export default interface User {
  name: string;
  email: string;
  address: string;
  city: string;
  district: string;
  email_verified_at: string | null;
  id: number;
  is_email_verified: boolean;
  mobile: number;
  opt_code: number;
  province: string;
}
