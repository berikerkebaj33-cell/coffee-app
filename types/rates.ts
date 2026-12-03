
export interface RatesResponse {
  result: string;
  base_code: string;
  time_last_update_utc?: string;
  rates: Record<string, number>;
}
