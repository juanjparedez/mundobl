'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Button,
  Form,
  Input,
  Popconfirm,
  Segmented,
  Select,
  Space,
  Tag,
  Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  RobotOutlined,
} from '@ant-design/icons';
import { NewsBody } from '@/components/news/NewsBody/NewsBody';
import { AdminPageHero } from '@/components/admin/AdminPageHero/AdminPageHero';
import { AdminTableToolbar } from '@/components/admin/AdminTableToolbar/AdminTableToolbar';
import { AdminNav } from '../AdminNav';
import { useMessage } from '@/hooks/useMessage';
import { useLocale } from '@/lib/providers/LocaleProvider';
import './noticias-admin.css';
import { DataTable, PanelModal } from '@/components/design-system';

// ─── Types ────────────────────────────────────────────────────────────────────

type NewsStatus = 'DRAFT' | 'REVIEW' | 'APPROVED' | 'PUBLISHED' | 'REJECTED';
type ViewMode = 'all' | NewsStatus;

interface NewsTag {
  tag: { id: number; name: string };
}

interface NewsRow {
  id: number;
  title: string;
  summary: string;
  originalUrl: string;
  sourceName: string;
  sourceLogo: string | null;
  imageUrl: string | null;
  publishedAt: string | null;
  status: NewsStatus;
  aiGenerated: boolean;
  florNotes: string | null;
  createdAt: string;
  updatedAt: string;
  relatedSeries: { id: number; title: string } | null;
  approvedBy: { id: string; name: string | null } | null;
  tags: NewsTag[];
}

interface NewsResponse {
  news: NewsRow[];
  total: number;
  page: number;
  pageSize: number;
}

interface FormValues {
  title: string;
  summary: string;
  originalUrl: string;
  sourceName: string;
  sourceLogo?: string;
  imageUrl?: string;
  publishedAt?: string;
  status: NewsStatus;
  aiGenerated: boolean;
  florNotes?: string;
  relatedSeriesId?: number | null;
  tagIds?: number[];
}

type Option = { value: number; label: string };

interface AiPanelValues {
  url: string;
  sourceName: string;
  articleText: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const PAGE_SIZE = 50;

const STATUS_COLOR: Record<NewsStatus, string> = {
  DRAFT: 'default',
  REVIEW: 'processing',
  APPROVED: 'success',
  PUBLISHED: 'green',
  REJECTED: 'error',
};

// ─── Component ────────────────────────────────────────────────────────────────

export function NoticiasClient() {
  const { t } = useLocale();
  const message = useMessage();

  const [news, setNews] = useState<NewsRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  // Lo que llega solo (ingesta diaria) entra en REVIEW: es lo que se viene
  // a mirar, asi que la pagina abre ahi.
  const [view, setView] = useState<ViewMode>('REVIEW');
  const [seriesOptions, setSeriesOptions] = useState<Option[]>([]);
  const [tagOptions, setTagOptions] = useState<Option[]>([]);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal estados
  const [editingRow, setEditingRow] = useState<NewsRow | null>(null);
  const [previewRow, setPreviewRow] = useState<NewsRow | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // AI panel
  const [aiTarget, setAiTarget] = useState<NewsRow | null>(null);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiForm] = Form.useForm<AiPanelValues>();
  const [mainForm] = Form.useForm<FormValues>();

  const liveTitle = Form.useWatch('title', mainForm);
  const liveBody = Form.useWatch('summary', mainForm);

  const startAi = (row: NewsRow | null) => {
    setAiTarget(row);
    setPreviewRow(null);
    aiForm.resetFields();
    if (row)
      aiForm.setFieldsValue({
        url: row.originalUrl,
        sourceName: row.sourceName,
      });
    setIsAiOpen(true);
  };

  // ─── Data loading ───────────────────────────────────────────────────────────

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        pageSize: String(PAGE_SIZE),
      });
      if (view !== 'all') params.set('status', view);
      if (search) params.set('q', search);

      const res = await fetch(`/api/admin/news?${params.toString()}`);
      if (!res.ok) throw new Error(t('newsAdmin.errorLoadingNews'));
      const data: NewsResponse = await res.json();
      setNews(data.news);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
      message.error(t('newsAdmin.errorLoadingNews'));
    } finally {
      setLoading(false);
    }
  }, [page, view, search, message, t]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetch('/api/tags')
      .then((res) => (res.ok ? res.json() : []))
      .then((tags: Array<{ id: number; name: string }>) =>
        setTagOptions(tags.map((tag) => ({ value: tag.id, label: tag.name })))
      )
      .catch(() => {});
  }, []);

  const searchSeries = (query: string) => {
    if (query.trim().length < 2) return;
    fetch(`/api/series/search?q=${encodeURIComponent(query)}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: Array<{ id: number; title: string }>) =>
        setSeriesOptions(
          rows.map((row) => ({ value: row.id, label: row.title }))
        )
      )
      .catch(() => {});
  };

  // ─── Status change ──────────────────────────────────────────────────────────

  const handleStatusChange = async (id: number, newStatus: NewsStatus) => {
    try {
      const res = await fetch(`/api/admin/news?id=${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        throw new Error(err.error ?? t('newsAdmin.errorUpdatingStatus'));
      }
      message.success(t('newsAdmin.statusUpdatedSuccess'));
      setNews((prev) =>
        view !== 'all' && view !== newStatus
          ? prev.filter((n) => n.id !== id)
          : prev.map((n) => (n.id === id ? { ...n, status: newStatus } : n))
      );
      if (view !== 'all' && view !== newStatus) {
        setTotal((prev) => Math.max(prev - 1, 0));
      }
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : t('newsAdmin.errorUpdatingStatus');
      message.error(msg);
    }
  };

  // ─── Delete ─────────────────────────────────────────────────────────────────

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/admin/news?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(t('newsAdmin.errorDeletingNews'));
      message.success(t('newsAdmin.newsDeletedSuccess'));
      setNews((prev) => prev.filter((n) => n.id !== id));
      setTotal((prev) => Math.max(prev - 1, 0));
    } catch (error) {
      console.error(error);
      message.error(t('newsAdmin.errorDeletingNews'));
    }
  };

  // ─── Form (create / edit) ───────────────────────────────────────────────────

  const openCreateForm = () => {
    setEditingRow(null);
    mainForm.resetFields();
    mainForm.setFieldsValue({ status: 'DRAFT', aiGenerated: true });
    setIsFormOpen(true);
  };

  const openEditForm = (row: NewsRow) => {
    mainForm.resetFields();
    setEditingRow(row);
    mainForm.setFieldsValue({
      title: row.title,
      summary: row.summary,
      originalUrl: row.originalUrl,
      sourceName: row.sourceName,
      sourceLogo: row.sourceLogo ?? undefined,
      imageUrl: row.imageUrl ?? undefined,
      publishedAt: row.publishedAt
        ? new Date(row.publishedAt).toISOString().split('T')[0]
        : undefined,
      status: row.status,
      aiGenerated: row.aiGenerated,
      florNotes: row.florNotes ?? undefined,
      relatedSeriesId: row.relatedSeries?.id ?? null,
      tagIds: row.tags.map((item) => item.tag.id),
    });
    setSeriesOptions(
      row.relatedSeries
        ? [{ value: row.relatedSeries.id, label: row.relatedSeries.title }]
        : []
    );
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values: FormValues) => {
    setIsSaving(true);
    try {
      const isEdit = !!editingRow;
      const url = isEdit
        ? `/api/admin/news?id=${editingRow!.id}`
        : '/api/admin/news';
      const method = isEdit ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          relatedSeriesId: values.relatedSeriesId ?? null,
          tagIds: values.tagIds ?? [],
        }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        throw new Error(err.error ?? t('newsAdmin.errorSavingNews'));
      }

      message.success(
        isEdit
          ? t('newsAdmin.newsUpdatedSuccess')
          : t('newsAdmin.newsCreatedSuccess')
      );
      setIsFormOpen(false);
      await fetchData();
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : t('newsAdmin.errorSavingNews');
      message.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  // ─── AI generation ──────────────────────────────────────────────────────────

  const handleAiGenerate = async (values: AiPanelValues) => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/admin/news/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        throw new Error(
          res.status === 422
            ? t('newsAdmin.insufficientEvidence')
            : (err.error ?? t('newsAdmin.aiGenerationError'))
        );
      }
      const data = (await res.json()) as {
        summary: string;
        suggestedTitle: string | null;
      };

      // Keep the existing record, associations, review status and private notes.
      setIsAiOpen(false);
      aiForm.resetFields();
      if (aiTarget) openEditForm(aiTarget);
      else openCreateForm();
      mainForm.setFieldsValue({
        summary: data.summary,
        title: data.suggestedTitle ?? aiTarget?.title,
        originalUrl: values.url,
        sourceName: values.sourceName,
        aiGenerated: true,
      });
      message.success(t('newsAdmin.aiSummarySuccess'));
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : t('newsAdmin.aiGenerationError');
      message.error(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  // ─── Columns ─────────────────────────────────────────────────────────────────

  const STATUS_LABEL: Record<NewsStatus, string> = {
    DRAFT: t('newsAdmin.draftStatus'),
    REVIEW: t('newsAdmin.reviewStatus'),
    APPROVED: t('newsAdmin.approvedStatus'),
    PUBLISHED: t('newsAdmin.publishedStatus'),
    REJECTED: t('newsAdmin.rejectedStatus'),
  };

  const columns: ColumnsType<NewsRow> = [
    {
      title: t('newsAdmin.tableColumnId'),
      dataIndex: 'id',
      width: 60,
    },
    {
      title: t('newsAdmin.tableColumnTitle'),
      dataIndex: 'title',
      render: (title: string, row) => (
        <div className="noticias-admin__title-cell">
          <span className="noticias-admin__title-text">{title}</span>
          <span className="noticias-admin__source">{row.sourceName}</span>
        </div>
      ),
    },
    {
      title: t('newsAdmin.tableColumnStatus'),
      dataIndex: 'status',
      width: 130,
      render: (status: NewsStatus, row) => (
        <Select
          value={status}
          size="small"
          style={{ width: 130 }}
          onChange={(val) => handleStatusChange(row.id, val)}
          options={Object.entries(STATUS_LABEL).map(([value, label]) => ({
            value,
            label,
          }))}
        />
      ),
    },
    {
      title: t('newsAdmin.tableColumnAi'),
      dataIndex: 'aiGenerated',
      width: 50,
      render: (ai: boolean) =>
        ai ? (
          <Tooltip title={t('newsAdmin.aiGeneratedTooltip')}>
            <RobotOutlined style={{ color: '#6366f1' }} />
          </Tooltip>
        ) : null,
    },
    {
      title: t('newsAdmin.tableColumnCreatedAt'),
      dataIndex: 'createdAt',
      width: 110,
      render: (d: string) => new Date(d).toLocaleDateString('es-AR'),
    },
    {
      title: t('newsAdmin.tableColumnActions'),
      key: 'actions',
      width: 120,
      render: (_: unknown, row: NewsRow) => (
        <Space size="small">
          {row.status === 'REVIEW' && (
            <>
              <Tooltip title={t('newsAdmin.publishButton')}>
                <Button
                  type="primary"
                  size="small"
                  icon={<CheckOutlined />}
                  aria-label={t('newsAdmin.publishButton')}
                  onClick={() => void handleStatusChange(row.id, 'PUBLISHED')}
                />
              </Tooltip>
              <Tooltip title={t('newsAdmin.discardButton')}>
                <Button
                  size="small"
                  icon={<CloseOutlined />}
                  aria-label={t('newsAdmin.discardButton')}
                  onClick={() => void handleStatusChange(row.id, 'REJECTED')}
                />
              </Tooltip>
            </>
          )}
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => setPreviewRow(row)}
          />
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => openEditForm(row)}
          />
          <Popconfirm
            title={t('newsAdmin.deleteConfirmTitle')}
            onConfirm={() => handleDelete(row.id)}
            okText={t('newsAdmin.deleteButton')}
            cancelText={t('newsAdmin.cancelButton')}
          >
            <Button icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // ─── Render ──────────────────────────────────────────────────────────────────

  const viewOptions = [
    { label: t('newsAdmin.allViewOption'), value: 'all' },
    { label: t('newsAdmin.draftStatus'), value: 'DRAFT' },
    { label: t('newsAdmin.reviewStatus'), value: 'REVIEW' },
    { label: t('newsAdmin.approvedStatus'), value: 'APPROVED' },
    { label: t('newsAdmin.publishedStatus'), value: 'PUBLISHED' },
    { label: t('newsAdmin.rejectedStatus'), value: 'REJECTED' },
  ];

  return (
    <>
      <div className="admin-page-wrapper">
        <AdminNav />
        <div className="noticias-admin">
          <AdminPageHero
            title={t('newsAdmin.pageTitle')}
            subtitle={t('newsAdmin.pageSubtitle')}
            stats={[{ label: t('newsAdmin.totalNewsStat'), value: total }]}
          />

          <AdminTableToolbar
            filters={
              <Segmented
                options={viewOptions}
                value={view}
                onChange={(val) => {
                  setView(val as ViewMode);
                  setPage(1);
                }}
              />
            }
            searchPlaceholder={t('newsAdmin.searchPlaceholder')}
            searchValue={searchInput}
            onSearchChange={setSearchInput}
            onSearchSubmit={() => {
              setSearch(searchInput);
              setPage(1);
            }}
            onSearchClear={() => {
              setSearchInput('');
              setSearch('');
              setPage(1);
            }}
            rightActions={
              <Space>
                <Button icon={<RobotOutlined />} onClick={() => startAi(null)}>
                  {t('newsAdmin.generateWithAiButton')}
                </Button>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={openCreateForm}
                >
                  {t('newsAdmin.newNewsButton')}
                </Button>
              </Space>
            }
          />

          <DataTable<NewsRow>
            columns={columns}
            dataSource={news}
            rowKey="id"
            loading={loading}
            pageSize={PAGE_SIZE}
            page={page}
            total={total}
            onPageChange={(p) => setPage(p)}
            showTotal={(t_total) =>
              t('newsAdmin.paginationTotal', { total: t_total })
            }
            className="noticias-admin__table"
          />

          {/* ── Modal preview ── */}
          <PanelModal
            title={previewRow?.title ?? t('newsAdmin.previewModalTitle')}
            size="md"
            open={!!previewRow}
            onClose={() => setPreviewRow(null)}
            footer={
              <Space wrap>
                <Tag
                  color={
                    previewRow ? STATUS_COLOR[previewRow.status] : 'default'
                  }
                >
                  {previewRow ? STATUS_LABEL[previewRow.status] : ''}
                </Tag>
                {previewRow && (
                  <Button
                    size="small"
                    href={previewRow.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('newsAdmin.viewSourceButton')}
                  </Button>
                )}
                {previewRow &&
                  ['DRAFT', 'REVIEW'].includes(previewRow.status) && (
                    <Button
                      size="small"
                      icon={<RobotOutlined />}
                      onClick={() => startAi(previewRow)}
                    >
                      {t('newsAdmin.rewrite')}
                    </Button>
                  )}
                <Button onClick={() => setPreviewRow(null)}>
                  {t('newsAdmin.closeButton')}
                </Button>
              </Space>
            }
          >
            {previewRow && (
              <div className="noticias-admin__preview">
                {previewRow.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewRow.imageUrl}
                    alt={previewRow.title}
                    className="noticias-admin__preview-img"
                  />
                )}
                <p className="noticias-admin__preview-source">
                  {t('newsAdmin.previewSourceLabel')}{' '}
                  <strong>{previewRow.sourceName}</strong>
                  {previewRow.publishedAt && (
                    <>
                      {' '}
                      ·{' '}
                      {new Date(previewRow.publishedAt).toLocaleDateString(
                        'es-AR'
                      )}
                    </>
                  )}
                </p>
                <div className="noticias-admin__preview-body">
                  <NewsBody summary={previewRow.summary} />
                </div>
                {previewRow.tags.length > 0 && (
                  <div className="noticias-admin__preview-tags">
                    {previewRow.tags.map((t_tag) => (
                      <Tag key={t_tag.tag.id}>{t_tag.tag.name}</Tag>
                    ))}
                  </div>
                )}
                {previewRow.florNotes && (
                  <div className="noticias-admin__preview-notes">
                    <strong>{t('newsAdmin.previewPrivateNotesLabel')}</strong>{' '}
                    {previewRow.florNotes}
                  </div>
                )}
              </div>
            )}
          </PanelModal>

          {/* ── Modal form crear/editar ── */}
          <PanelModal
            title={
              editingRow
                ? t('newsAdmin.editNewsModalTitle', { id: editingRow.id })
                : t('newsAdmin.newNewsModalTitle')
            }
            size="md"
            open={isFormOpen}
            onClose={() => setIsFormOpen(false)}
            footer={null}
            destroyOnHidden
          >
            <Form
              form={mainForm}
              layout="vertical"
              onFinish={handleFormSubmit}
              className="noticias-admin__form"
            >
              <Form.Item
                label={t('newsAdmin.titleLabel')}
                name="title"
                rules={[
                  { required: true, message: t('newsAdmin.titleRequired') },
                ]}
              >
                <Input placeholder={t('newsAdmin.titlePlaceholder')} />
              </Form.Item>

              <Form.Item
                label={t('newsAdmin.summaryLabel')}
                name="summary"
                rules={[
                  { required: true, message: t('newsAdmin.summaryRequired') },
                ]}
              >
                <Input.TextArea
                  rows={6}
                  placeholder={t('newsAdmin.summaryPlaceholder')}
                />
              </Form.Item>

              {liveBody && (
                <details className="noticias-admin__comparison">
                  <summary>{t('newsAdmin.previewModalTitle')}</summary>
                  <h3>{liveTitle}</h3>
                  <NewsBody summary={liveBody} />
                  {editingRow &&
                    (editingRow.summary !== liveBody ||
                      editingRow.title !== liveTitle) && (
                      <>
                        <hr />
                        <strong>{t('newsAdmin.savedVersion')}</strong>
                        <h3>{editingRow.title}</h3>
                        <NewsBody summary={editingRow.summary} />
                      </>
                    )}
                </details>
              )}
              <div className="noticias-admin__form-row">
                <Form.Item
                  label={t('newsAdmin.originalUrlLabel')}
                  name="originalUrl"
                  rules={[
                    {
                      required: true,
                      message: t('newsAdmin.originalUrlRequired'),
                    },
                  ]}
                  style={{ flex: 1 }}
                >
                  <Input placeholder="https://…" />
                </Form.Item>
                <Form.Item
                  label={t('newsAdmin.sourceNameLabel')}
                  name="sourceName"
                  rules={[
                    {
                      required: true,
                      message: t('newsAdmin.sourceNameRequired'),
                    },
                  ]}
                  style={{ flex: 1 }}
                >
                  <Input placeholder={t('newsAdmin.sourceNamePlaceholder')} />
                </Form.Item>
              </div>

              <div className="noticias-admin__form-row">
                <Form.Item
                  label={t('newsAdmin.sourceLogoUrlLabel')}
                  name="sourceLogo"
                  style={{ flex: 1 }}
                >
                  <Input
                    placeholder={t('newsAdmin.sourceLogoUrlPlaceholder')}
                  />
                </Form.Item>
                <Form.Item
                  label={t('newsAdmin.imageUrlLabel')}
                  name="imageUrl"
                  style={{ flex: 1 }}
                >
                  <Input placeholder={t('newsAdmin.imageUrlPlaceholder')} />
                </Form.Item>
              </div>

              <div className="noticias-admin__form-row">
                <Form.Item
                  label={t('newsAdmin.publishedAtLabel')}
                  name="publishedAt"
                  style={{ flex: 1 }}
                >
                  <Input type="date" />
                </Form.Item>
                <Form.Item
                  label={t('newsAdmin.statusLabel')}
                  name="status"
                  rules={[{ required: true }]}
                  style={{ flex: 1 }}
                >
                  <Select
                    options={Object.entries(STATUS_LABEL).map(
                      ([value, label]) => ({
                        value,
                        label,
                      })
                    )}
                  />
                </Form.Item>
              </div>

              <div className="noticias-admin__form-row">
                <Form.Item
                  label={t('newsAdmin.relatedSeriesLabel')}
                  name="relatedSeriesId"
                  style={{ flex: 1 }}
                >
                  <Select
                    showSearch
                    allowClear
                    filterOption={false}
                    onSearch={searchSeries}
                    options={seriesOptions}
                    placeholder={t('newsAdmin.relatedSeriesPlaceholder')}
                  />
                </Form.Item>
                <Form.Item
                  label={t('newsAdmin.tagsLabel')}
                  name="tagIds"
                  style={{ flex: 1 }}
                >
                  <Select
                    mode="multiple"
                    allowClear
                    optionFilterProp="label"
                    options={tagOptions}
                  />
                </Form.Item>
              </div>

              <Form.Item
                label={t('newsAdmin.privateNotesLabel')}
                name="florNotes"
              >
                <Input.TextArea
                  rows={2}
                  placeholder={t('newsAdmin.privateNotesPlaceholder')}
                />
              </Form.Item>

              <div className="noticias-admin__form-actions">
                <Button onClick={() => setIsFormOpen(false)}>
                  {t('newsAdmin.cancelButton')}
                </Button>
                <Button type="primary" htmlType="submit" loading={isSaving}>
                  {editingRow
                    ? t('newsAdmin.saveChangesButton')
                    : t('newsAdmin.createNewsButton')}
                </Button>
              </div>
            </Form>
          </PanelModal>

          {/* ── Modal AI generator ── */}
          <PanelModal
            title={t('newsAdmin.aiGeneratorModalTitle')}
            size="md"
            open={isAiOpen}
            onClose={() => {
              if (!isGenerating) setIsAiOpen(false);
            }}
            footer={null}
            destroyOnHidden
          >
            <p className="noticias-admin__ai-disclaimer">
              {t('newsAdmin.aiDisclaimer')}
            </p>
            {aiTarget && (
              <Button
                href={aiTarget.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('newsAdmin.viewSourceButton')}
              </Button>
            )}
            <Form form={aiForm} layout="vertical" onFinish={handleAiGenerate}>
              <Form.Item
                label={t('newsAdmin.aiUrlLabel')}
                name="url"
                rules={[
                  { required: true, message: t('newsAdmin.aiUrlRequired') },
                ]}
              >
                <Input readOnly={!!aiTarget} placeholder="https://…" />
              </Form.Item>
              <Form.Item
                label={t('newsAdmin.aiSourceNameLabel')}
                name="sourceName"
                rules={[
                  {
                    required: true,
                    message: t('newsAdmin.aiSourceNameRequired'),
                  },
                ]}
              >
                <Input placeholder={t('newsAdmin.sourceNamePlaceholder')} />
              </Form.Item>
              <Form.Item
                label={t('newsAdmin.aiArticleTextLabel')}
                name="articleText"
                rules={[
                  {
                    required: true,
                    message: t('newsAdmin.aiArticleTextRequired'),
                  },
                ]}
              >
                <Input.TextArea
                  rows={8}
                  maxLength={8000}
                  showCount
                  placeholder={t('newsAdmin.aiArticleTextPlaceholder')}
                />
              </Form.Item>
              <div className="noticias-admin__form-actions">
                <Button
                  disabled={isGenerating}
                  onClick={() => setIsAiOpen(false)}
                >
                  {t('newsAdmin.cancelButton')}
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<RobotOutlined />}
                  loading={isGenerating}
                >
                  {t('newsAdmin.generateSummaryButton')}
                </Button>
              </div>
            </Form>
          </PanelModal>
        </div>
      </div>
    </>
  );
}
