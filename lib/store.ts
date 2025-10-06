import { configureStore } from "@reduxjs/toolkit"
import dashboardReducer from "./features/dashboard-slice"

export const makeStore = () => {
  return configureStore({
    reducer: {
      dashboard: dashboardReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore["getState"]>
export type AppDispatch = AppStore["dispatch"]
