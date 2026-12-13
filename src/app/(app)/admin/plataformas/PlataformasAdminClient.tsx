'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Button,
  Input,
  InputNumber,
  Form,
  Select,
  Popconfirm,
  Space,
  Switch,
  Tag,
} from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  LinkOutlined,
  MinusCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useMessage } from '@/hooks/useMessage';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { interpolateMessage } from '@/lib/i18n-format';
import type { TranslationKey } from '@/i18n/messages';
import { AdminPageHero } from '@/components/admin/AdminPageHero/AdminPageHero';
import { AdminTableToolbar } from '@/components/admin/AdminTableToolbar/AdminTableToolbar';
import { DataTable, PanelModal } from '@/components/design-system';
import {
  PLATFORM_CURRENCIES,
  PLATFORM_DESCRIPTION_KEYS,
  PLATFORM_PERIODS,
  type PlatformPlan,
  type StreamingPlatformAdmin,
} from '@/lib/streaming-platforms';
import { AdminNav } from '../AdminNav';
import '../admin.css';
import './plataformas-admin.css';

const API = '/api/admin/platforms';

/** Codigos de error de la API -> texto traducido. */
const ERROR_KEYS: Record<string, TranslationKey> = {
  name: 'adminPlatforms.errorName',
  slug: 'adminPlatforms.errorSlug',
  sourceUrl: 'adminPlatforms.errorSourceUrl',
  reviewedOn: 'adminPlatforms.errorReviewedOn',
  country: 'adminPlatforms.errorCountry',
  descriptionKey: 'adminPlatforms.errorDescriptionKey',
  pricingStatus: 'adminPlatforms.errorPricingStatus',
  plans: 'adminPlatforms.errorPlans',
  slugTaken: 'adminPlatforms.errorSlugTaken',
  notFound: 'adminPlatforms.errorNotFound',
};

const GLOBAL_COUNTRY = 'global';

interface PlatformFormValues {
  name: string;
  slug: string;
  sourceUrl: string;
  reviewedOn: string;
  country: 'AR' | typeof GLOBAL_COUNTRY;
  pricingStatus: StreamingPlatformAdmin['pricingStatus'];
  descriptionKey?: string;
  description?: string;
  plans?: PlatformPlan[];
  sortOrder: number;
  active: boolean;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

async function errorCode(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => null);
  if (typeof body === 'object' && body && 'error' in body) {
    const { error } = body as { error: unknown };
    if (typeof error === 'string') return error;
  }
  return 'saveError';
}

export function PlataformasAdminClient() {
  const message = useMessage();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { t } = useLocale();
  const [platforms, setPlatforms] = useState<StreamingPlatformAdmin[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StreamingPlatformAdmin | null>(null);
  const [form] = Form.useForm<PlatformFormValues>();
  const pricingStatus = Form.useWatch('pricingStatus', form);

  const errorText = useCallback(
    (code: string, fallback: TranslationKey) => t(ERROR_KEYS[code] ?? fallback),
    [t]
  );

  const loadPlatforms = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error(await errorCode(response));
      setPlatforms((await response.json()) as StreamingPlatformAdmin[]);
    } catch (error) {
      message.error(t('adminPlatforms.loadError'));
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [message, t]);

  useEffect(() => {
    loadPlatforms();
  }, [loadPlatforms]);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return platforms;
    return platforms.filter(
      (platform) =>
        platform.name.toLowerCase().includes(term) ||
        platform.slug.includes(term)
    );
  }, [platforms, searchTerm]);

  const formatPlan = useCallback(
    (plan: PlatformPlan) =>
      interpolateMessage(t('adminPlatforms.planSummary'), {
        name: plan.name,
        currency: plan.currency,
        amount: plan.amount.toLocaleString(),
        months: plan.months,
      }),
    [t]
  );

  const descriptionOptions = useMemo(
    () =>
      PLATFORM_DESCRIPTION_KEYS.map((key) => ({
        value: key,
        label: t(`platformGuide.${key}`),
      })),
    [t]
  );

  const handleOpenModal = (platform?: StreamingPlatformAdmin) => {
    form.resetFields();
    setEditing(platform ?? null);
    form.setFieldsValue(
      platform
        ? {
            name: platform.name,
            slug: platform.slug,
            sourceUrl: platform.sourceUrl,
            reviewedOn: platform.reviewedOn,
            country: platform.country ?? GLOBAL_COUNTRY,
            pricingStatus: platform.pricingStatus,
            descriptionKey: platform.descriptionKey ?? undefined,
            description: platform.description ?? undefined,
            plans: platform.plans,
            sortOrder: platform.sortOrder,
            active: platform.active,
          }
        : {
            reviewedOn: today(),
            country: GLOBAL_COUNTRY,
            pricingStatus: 'consult',
            plans: [],
            sortOrder: (platforms.at(-1)?.sortOrder ?? 0) + 10,
            active: true,
          }
    );
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditing(null);
    form.resetFields();
  };

  const handleSubmit = async (values: PlatformFormValues) => {
    setSaving(true);
    try {
      const response = await fetch(editing ? `${API}/${editing.id}` : API, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          countryCode: values.country === 'AR' ? 'AR' : null,
          descriptionKey: values.descriptionKey ?? null,
          plans: values.pricingStatus === 'observed' ? values.plans : [],
        }),
      });
      if (!response.ok) {
        message.error(
          errorText(await errorCode(response), 'adminPlatforms.saveError')
        );
        return;
      }
      message.success(
        editing
          ? t('adminPlatforms.updateSuccess')
          : t('adminPlatforms.createSuccess')
      );
      handleCloseModal();
      loadPlatforms();
    } catch (error) {
      message.error(t('adminPlatforms.saveError'));
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        message.error(
          errorText(await errorCode(response), 'adminPlatforms.deleteError')
        );
        return;
      }
      message.success(t('adminPlatforms.deleteSuccess'));
      loadPlatforms();
    } catch (error) {
      message.error(t('adminPlatforms.deleteError'));
      console.error(error);
    }
  };

  const columns = [
    {
      title: t('adminPlatforms.columnName'),
      key: 'name',
      render: (record: StreamingPlatformAdmin) => (
        <a
          href={record.sourceUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="plataformas-admin__link"
        >
          <LinkOutlined /> {record.name}
        </a>
      ),
      sorter: (a: StreamingPlatformAdmin, b: StreamingPlatformAdmin) =>
        a.name.localeCompare(b.name),
    },
    {
      title: t('adminPlatforms.columnPrices'),
      key: 'plans',
      render: (record: StreamingPlatformAdmin) =>
        record.pricingStatus === 'observed' ? (
          <div className="plataformas-admin__plans">
            {record.plans.map((plan) => (
              <Tag key={`${plan.name}-${plan.months}`}>{formatPlan(plan)}</Tag>
            ))}
          </div>
        ) : (
          <Tag>{t('adminPlatforms.statusConsult')}</Tag>
        ),
    },
    {
      title: t('adminPlatforms.columnReviewed'),
      dataIndex: 'reviewedOn',
      key: 'reviewedOn',
      width: 120,
      sorter: (a: StreamingPlatformAdmin, b: StreamingPlatformAdmin) =>
        a.reviewedOn.localeCompare(b.reviewedOn),
      responsive: ['md' as const],
    },
    {
      title: t('adminPlatforms.columnVisible'),
      key: 'active',
      width: 100,
      render: (record: StreamingPlatformAdmin) =>
        record.active ? (
          <Tag color="success">{t('adminPlatforms.visibleYes')}</Tag>
        ) : (
          <Tag>{t('adminPlatforms.visibleNo')}</Tag>
        ),
      responsive: ['md' as const],
    },
    {
      title: t('adminPlatforms.columnOrder'),
      dataIndex: 'sortOrder',
      key: 'sortOrder',
      width: 80,
      sorter: (a: StreamingPlatformAdmin, b: StreamingPlatformAdmin) =>
        a.sortOrder - b.sortOrder,
      responsive: ['lg' as const],
    },
    {
      title: t('adminPlatforms.columnActions'),
      key: 'actions',
      render: (record: StreamingPlatformAdmin) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
            size="small"
          >
            {!isMobile && t('adminPlatforms.actionEdit')}
          </Button>
          <Popconfirm
            title={t('adminPlatforms.deleteTitle')}
            description={interpolateMessage(
              t('adminPlatforms.deleteDescription'),
              { name: record.name }
            )}
            onConfirm={() => handleDelete(record.id)}
            okText={t('adminPlatforms.actionDelete')}
            cancelText={t('adminPlatforms.cancel')}
            okButtonProps={{ danger: true }}
          >
            <Button danger icon={<DeleteOutlined />} size="small">
              {!isMobile && t('adminPlatforms.actionDelete')}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="admin-page-wrapper">
      <AdminNav />

      <AdminPageHero
        title={t('adminPlatforms.title')}
        subtitle={t('adminPlatforms.subtitle')}
        stats={[
          { label: t('adminPlatforms.statsTotal'), value: platforms.length },
          {
            label: t('adminPlatforms.statsVisible'),
            value: platforms.filter((platform) => platform.active).length,
          },
        ]}
      />

      <AdminTableToolbar
        filters={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleOpenModal()}
          >
            {isMobile
              ? t('adminPlatforms.newItemShort')
              : t('adminPlatforms.newItem')}
          </Button>
        }
        searchPlaceholder={t('adminPlatforms.searchPlaceholder')}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={() => undefined}
        onSearchClear={() => setSearchTerm('')}
      />

      <DataTable
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        loading={loading}
        pageSize={20}
      />

      <PanelModal
        title={
          editing
            ? t('adminPlatforms.modalEditTitle')
            : t('adminPlatforms.modalNewTitle')
        }
        size="lg"
        open={modalOpen}
        onClose={handleCloseModal}
        onOk={() => form.submit()}
        okText={t('adminPlatforms.save')}
        cancelText={t('adminPlatforms.cancel')}
        confirmLoading={saving}
        forceRender
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label={t('adminPlatforms.fieldName')}
            name="name"
            rules={[{ required: true, message: t('adminPlatforms.errorName') }]}
          >
            <Input maxLength={80} />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldSlug')}
            name="slug"
            extra={t('adminPlatforms.hintSlug')}
            rules={[
              {
                required: true,
                pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: t('adminPlatforms.errorSlug'),
              },
            ]}
          >
            <Input maxLength={60} />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldSourceUrl')}
            name="sourceUrl"
            extra={t('adminPlatforms.hintSourceUrl')}
            rules={[
              {
                required: true,
                type: 'url',
                pattern: /^https:\/\//,
                message: t('adminPlatforms.errorSourceUrl'),
              },
            ]}
          >
            <Input placeholder="https://" />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldReviewedOn')}
            name="reviewedOn"
            extra={t('adminPlatforms.hintReviewedOn')}
            rules={[
              {
                required: true,
                pattern: /^\d{4}-\d{2}-\d{2}$/,
                message: t('adminPlatforms.errorReviewedOn'),
              },
            ]}
          >
            <Input placeholder="YYYY-MM-DD" maxLength={10} />
          </Form.Item>

          <Form.Item label={t('adminPlatforms.fieldCountry')} name="country">
            <Select
              options={[
                {
                  value: GLOBAL_COUNTRY,
                  label: t('adminPlatforms.countryGlobal'),
                },
                { value: 'AR', label: t('adminPlatforms.countryAr') },
              ]}
            />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldDescriptionKey')}
            name="descriptionKey"
            extra={t('adminPlatforms.hintDescriptionKey')}
          >
            <Select options={descriptionOptions} allowClear />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldDescription')}
            name="description"
          >
            <Input.TextArea rows={3} maxLength={400} />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldPricingStatus')}
            name="pricingStatus"
            extra={t('adminPlatforms.hintPricingStatus')}
          >
            <Select
              options={[
                {
                  value: 'observed',
                  label: t('adminPlatforms.statusObserved'),
                },
                {
                  value: 'consult',
                  label: t('adminPlatforms.statusConsult'),
                },
              ]}
            />
          </Form.Item>

          {pricingStatus === 'observed' && (
            <Form.List
              name="plans"
              rules={[
                {
                  validator: async (_, plans?: PlatformPlan[]) => {
                    if (!plans || plans.length === 0)
                      throw new Error(t('adminPlatforms.errorPlans'));
                  },
                },
              ]}
            >
              {(fields, { add, remove }, { errors }) => (
                <>
                  {fields.map((field) => (
                    <div
                      key={field.key}
                      className="plataformas-admin__plan-row"
                    >
                      <Form.Item
                        name={[field.name, 'name']}
                        label={t('adminPlatforms.fieldPlanName')}
                        rules={[{ required: true, max: 60 }]}
                      >
                        <Input />
                      </Form.Item>
                      <Form.Item
                        name={[field.name, 'amount']}
                        label={t('adminPlatforms.fieldPlanAmount')}
                        rules={[{ required: true }]}
                      >
                        <InputNumber min={0.01} step={0.01} />
                      </Form.Item>
                      <Form.Item
                        name={[field.name, 'currency']}
                        label={t('adminPlatforms.fieldPlanCurrency')}
                        rules={[{ required: true }]}
                      >
                        <Select
                          options={PLATFORM_CURRENCIES.map((currency) => ({
                            value: currency,
                            label: currency,
                          }))}
                        />
                      </Form.Item>
                      <Form.Item
                        name={[field.name, 'months']}
                        label={t('adminPlatforms.fieldPlanMonths')}
                        rules={[{ required: true }]}
                      >
                        <Select
                          options={PLATFORM_PERIODS.map((months) => ({
                            value: months,
                            label: String(months),
                          }))}
                        />
                      </Form.Item>
                      <Button
                        type="text"
                        aria-label={t('adminPlatforms.removePlan')}
                        icon={<MinusCircleOutlined />}
                        onClick={() => remove(field.name)}
                      />
                    </div>
                  ))}
                  <Form.ErrorList errors={errors} />
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() => add({ currency: 'ARS', months: 1 })}
                    disabled={fields.length >= 12}
                  >
                    {t('adminPlatforms.addPlan')}
                  </Button>
                </>
              )}
            </Form.List>
          )}

          <Form.Item label={t('adminPlatforms.fieldOrder')} name="sortOrder">
            <InputNumber min={0} />
          </Form.Item>

          <Form.Item
            label={t('adminPlatforms.fieldActive')}
            name="active"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </PanelModal>
    </div>
  );
}
