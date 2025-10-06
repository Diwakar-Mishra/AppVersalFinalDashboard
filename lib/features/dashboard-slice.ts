import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface KeywordData {
  id: string
  keyword: string
  cptBid: number
  type: "B"
  protection: boolean
  deliveryStatus: "Running"
  adGroupName: string
  status: boolean
}

export interface ConversionMetric {
  label: string
  value: string
  percentage: string
  isPositive?: boolean
}

export interface ChartDataPoint {
  date: string
  spend: number
}

export interface DashboardState {
  dateRange: {
    start: string
    end: string
  }
  conversions: ConversionMetric[]
  chartData: ChartDataPoint[]
  keywords: KeywordData[]
  filters: {
    deliveryStatus: string[]
  }
  showOnboarding: boolean
}

const initialState: DashboardState = {
  dateRange: {
    start: "Jul 5",
    end: "Jul 11, 2025",
  },
  conversions: [
    { label: "Conversions ROAS:", value: "0.00%", percentage: "0%" },
    { label: "Conversions ROAS:", value: "$6,109.89", percentage: "+27.42%", isPositive: true },
    { label: "Conversions ROAS:", value: "0.00%", percentage: "0%" },
    { label: "Conversions ROAS:", value: "$2,101", percentage: "0%" },
    { label: "Conversions ROAS:", value: "$2.91", percentage: "0%" },
    { label: "Conversions ROAS:", value: "0", percentage: "0%" },
    { label: "Conversions ROAS:", value: "$0.00", percentage: "0%" },
  ],
  chartData: [
    { date: "Day 1", spend: 776 },
    { date: "Day 2", spend: 652 },
    { date: "Day 3", spend: 430 },
    { date: "Day 4", spend: 775 },
    { date: "Day 5", spend: 912 },
    { date: "Day 6", spend: 654 },
    { date: "Day 7", spend: 398 },
    { date: "Day 8", spend: 430 },
    { date: "Day 9", spend: 776 },
    { date: "Day 10", spend: 652 },
    { date: "Day 11", spend: 430 },
    { date: "Day 12", spend: 398 },
    { date: "Day 13", spend: 652 },
    { date: "Day 14", spend: 776 },
    { date: "Day 15", spend: 430 },
    { date: "Day 16", spend: 1124 },
    { date: "Day 17", spend: 912 },
    { date: "Day 18", spend: 776 },
  ],
  keywords: [
    {
      id: "1",
      keyword: "[yers]",
      cptBid: 1.21,
      type: "B",
      protection: true,
      deliveryStatus: "Running",
      adGroupName: "Competitor",
      status: true,
    },
    {
      id: "2",
      keyword: "[idfc first bank]",
      cptBid: 1.21,
      type: "B",
      protection: true,
      deliveryStatus: "Running",
      adGroupName: "Competitor",
      status: true,
    },
    {
      id: "3",
      keyword: "[kotak bank]",
      cptBid: 1.21,
      type: "B",
      protection: true,
      deliveryStatus: "Running",
      adGroupName: "Competitor",
      status: true,
    },
    {
      id: "4",
      keyword: "[kotak shares]",
      cptBid: 1.21,
      type: "B",
      protection: true,
      deliveryStatus: "Running",
      adGroupName: "Competitor",
      status: true,
    },
  ],
  filters: {
    deliveryStatus: ["Running"],
  },
  showOnboarding: true,
}

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setDateRange: (state, action: PayloadAction<{ start: string; end: string }>) => {
      state.dateRange = action.payload
    },
    toggleKeywordStatus: (state, action: PayloadAction<string>) => {
      const keyword = state.keywords.find((k) => k.id === action.payload)
      if (keyword) {
        keyword.status = !keyword.status
      }
    },
    setDeliveryStatusFilter: (state, action: PayloadAction<string[]>) => {
      state.filters.deliveryStatus = action.payload
    },
    dismissOnboarding: (state) => {
      state.showOnboarding = false
    },
  },
})

export const { setDateRange, toggleKeywordStatus, setDeliveryStatusFilter, dismissOnboarding } = dashboardSlice.actions
export default dashboardSlice.reducer
