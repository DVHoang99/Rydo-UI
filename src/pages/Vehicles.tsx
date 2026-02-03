import {
  Row,
  Col,
  Card,
  Tag,
  Space,
  DatePicker,
  Spin,
  Alert,
  Select,
  Input,
  InputNumber,
  Button,
  Pagination,
} from 'antd'
import { CarOutlined } from '@ant-design/icons'
import { useEffect, useMemo, useState } from 'react'
import type { Dayjs } from 'dayjs'

const { RangePicker } = DatePicker
const { Option } = Select

const API_BASE_URL = '/api'
const CARS_ENDPOINT = '/cars'

type CarDto = {
  id: string
  ownerId: string
  brand: string
  model: string
  pricePerDay: number
  latitude: number
  longitude: number
}

type Filters = {
  brand?: string
  model?: string
  minPrice?: number
  maxPrice?: number
  latitude?: number
  longitude?: number
  maxDistanceKm?: number
}

type PagedCarsResponse = {
  items: CarDto[]
  total: number
}

/* ================= COMPONENT ================= */

export default function Vehicles() {
  const [range, setRange] = useState<[Dayjs | null, Dayjs | null]>([
    null,
    null,
  ])
  const [cars, setCars] = useState<CarDto[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [filters, setFilters] = useState<Filters>({})
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(12)
  const [total, setTotal] = useState(0)

  const fetchCars = async (
    nextFilters: Filters = {},
    nextPage = 0,
    nextPageSize = pageSize,
  ) => {
    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (nextFilters.brand) params.set('brand', nextFilters.brand)
      if (nextFilters.model) params.set('model', nextFilters.model)
      if (typeof nextFilters.minPrice === 'number')
        params.set('minPrice', String(nextFilters.minPrice))
      if (typeof nextFilters.maxPrice === 'number')
        params.set('maxPrice', String(nextFilters.maxPrice))
      if (typeof nextFilters.latitude === 'number')
        params.set('latitude', String(nextFilters.latitude))
      if (typeof nextFilters.longitude === 'number')
        params.set('longitude', String(nextFilters.longitude))
      if (typeof nextFilters.maxDistanceKm === 'number')
        params.set('maxDistanceKm', String(nextFilters.maxDistanceKm))
      params.set('page', String(nextPage))
      params.set('pageSize', String(nextPageSize))

      const query = params.toString()
      const response = await fetch(
        `${API_BASE_URL}${CARS_ENDPOINT}${query ? `?${query}` : ''}`,
      )
      if (!response.ok) {
        throw new Error(`Failed to load cars (${response.status})`)
      }
      const data = (await response.json()) as PagedCarsResponse | CarDto[]
      if (Array.isArray(data)) {
        setCars(data)
        setTotal(data.length)
      } else {
        setCars(data.items)
        setTotal(data.total)
      }
      setPage(nextPage)
      setPageSize(nextPageSize)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      if (cancelled) return
      await fetchCars({}, 0, pageSize)
    }
    run()
    return () => {
      cancelled = true
    }
  }, [pageSize])

  /* -------- FILTER LOGIC -------- */
  const filteredVehicles = useMemo(() => {
    return cars
  }, [cars])

  return (
    <>
      {/* 🔥 FILTER BAR – 1 DÒNG */}
      <Card style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }} size={12}>
          <Select
            mode="multiple"
            allowClear
            placeholder="Chọn tiêu chí lọc"
            value={selectedFields}
            onChange={(values) => setSelectedFields(values)}
            style={{ width: '100%' }}
          >
            <Option value="brand">Brand</Option>
            <Option value="model">Model</Option>
            <Option value="minPrice">Min price</Option>
            <Option value="maxPrice">Max price</Option>
            <Option value="latitude">Latitude</Option>
            <Option value="longitude">Longitude</Option>
            <Option value="maxDistanceKm">Max distance (km)</Option>
          </Select>

          {selectedFields.includes('brand') && (
            <Input
              placeholder="Brand"
              value={filters.brand}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, brand: e.target.value }))
              }
            />
          )}

          {selectedFields.includes('model') && (
            <Input
              placeholder="Model"
              value={filters.model}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, model: e.target.value }))
              }
            />
          )}

          {selectedFields.includes('minPrice') && (
            <InputNumber
              placeholder="Min price"
              min={0}
              style={{ width: '100%' }}
              value={filters.minPrice}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  minPrice: typeof value === 'number' ? value : undefined,
                }))
              }
            />
          )}

          {selectedFields.includes('maxPrice') && (
            <InputNumber
              placeholder="Max price"
              min={0}
              style={{ width: '100%' }}
              value={filters.maxPrice}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  maxPrice: typeof value === 'number' ? value : undefined,
                }))
              }
            />
          )}

          {selectedFields.includes('latitude') && (
            <InputNumber
              placeholder="Latitude"
              style={{ width: '100%' }}
              value={filters.latitude}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  latitude: typeof value === 'number' ? value : undefined,
                }))
              }
            />
          )}

          {selectedFields.includes('longitude') && (
            <InputNumber
              placeholder="Longitude"
              style={{ width: '100%' }}
              value={filters.longitude}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  longitude: typeof value === 'number' ? value : undefined,
                }))
              }
            />
          )}

          {selectedFields.includes('maxDistanceKm') && (
            <InputNumber
              placeholder="Max distance (km)"
              min={0}
              style={{ width: '100%' }}
              value={filters.maxDistanceKm}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  maxDistanceKm: typeof value === 'number' ? value : undefined,
                }))
              }
            />
          )}

          <Space style={{ width: '100%', justifyContent: 'space-between' }}>
            <RangePicker
              style={{ width: '100%' }}
              onChange={(values) => setRange(values ?? [null, null])}
            />
          </Space>

          <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button
              onClick={() => {
                setFilters({})
                setSelectedFields([])
                fetchCars({}, 0, pageSize)
              }}
            >
              Clear
            </Button>
            <Button
              type="primary"
              onClick={() => fetchCars(filters, 0, pageSize)}
              loading={loading}
            >
              Search
            </Button>
          </Space>
        </Space>
      </Card>

      {/* VEHICLE LIST */}
      {error && (
        <Alert
          type="error"
          showIcon
          title="Không tải được danh sách xe"
          description={error}
          style={{ marginBottom: 16 }}
        />
      )}
      {loading && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <Spin />
        </div>
      )}
      <Row gutter={[16, 16]}>
        {filteredVehicles.map((car) => (
          <Col key={car.id} xs={24} sm={12} md={8} lg={6}>
            <Card hoverable>
              <Space direction="vertical">
                <Space>
                  <CarOutlined />
                  <strong>{car.brand} {car.model}</strong>
                </Space>

                <div>💵 {car.pricePerDay.toLocaleString()} / ngày</div>
                <div>📍 {car.latitude.toFixed(4)}, {car.longitude.toFixed(4)}</div>

                <Tag color="green">AVAILABLE</Tag>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <Pagination
          current={page + 1}
          total={total}
          pageSize={pageSize}
          showSizeChanger
          onChange={(nextPage, nextPageSize) =>
            fetchCars(filters, nextPage - 1, nextPageSize)
          }
        />
      </div>
    </>
  )
}
