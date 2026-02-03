import { Modal, Form, Input, Select } from 'antd'

interface Props {
  open: boolean
  onCancel: () => void
  onSubmit: (data: any) => void
  initialValues?: any
}

export default function RideFormModal({
  open,
  onCancel,
  onSubmit,
  initialValues,
}: Props) {
  const [form] = Form.useForm()

  return (
    <Modal
      open={open}
      title={initialValues ? 'Edit Ride' : 'Create Ride'}
      okText="Save"
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then((values) => {
          form.resetFields()
          onSubmit(values)
        })
      }}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
      >
        <Form.Item
          name="driver"
          label="Driver"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true }]}
        >
          <Select
            options={[
              { value: 'Pending' },
              { value: 'In Progress' },
              { value: 'Completed' },
            ]}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}
