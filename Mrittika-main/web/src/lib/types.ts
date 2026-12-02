export interface CartItem {
  id: string;
  lineId: string;
  name: string;
  slug: string;
  price: number;
  mrp?: number;
  qty: number;
  image: string;
  variantKey?: string;
  variantName?: string;
  sku?: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface TrackingStatus {
  awb: string;
  currentStatus: string;
  deliveredDate?: string;
  shipmentTrackActivities: {
    date: string;
    activity: string;
    location: string;
  }[];
}
