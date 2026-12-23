import type { SubService } from "../../subServiceTypes";
import { demandForecastingSoftware } from "./demandForecasting";
import { inventoryOptimizationSoftware } from "./inventoryOptimization";
import { supplyChainPlanningSoftware } from "./supplyChainPlanning";
import { salesOperationsPlanningSoftware } from "./salesOperationsPlanning";
import { replenishmentPlanningSoftware } from "./replenishmentPlanning";
import { productionPlanningSoftware } from "./productionPlanning";
import { retailWholesalePlanningSoftware } from "./retailWholesalePlanning";
import { businessAnalyticsReportingSoftware } from "./businessAnalyticsReporting";
import { erpIntegrationServices } from "./erpIntegration";

/**
 * The nine planning, forecasting and analytics software services, in display
 * order. AI Business Planning is an AI service, so it is listed with the other
 * AI services (see subServices/index.ts) and no longer here.
 */
export const planningSubServices: SubService[] = [
  demandForecastingSoftware,
  inventoryOptimizationSoftware,
  supplyChainPlanningSoftware,
  salesOperationsPlanningSoftware,
  replenishmentPlanningSoftware,
  productionPlanningSoftware,
  retailWholesalePlanningSoftware,
  businessAnalyticsReportingSoftware,
  erpIntegrationServices,
];
