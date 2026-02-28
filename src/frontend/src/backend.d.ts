import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type InquiryId = bigint;
export interface Inquiry {
    id: InquiryId;
    name: string;
    email: string;
    message: string;
    preferredDate: string;
    timestamp: Time;
    phone: string;
    eventType: string;
}
export type Time = bigint;
export interface backendInterface {
    getInquiries(): Promise<Array<Inquiry>>;
    getInquiryCount(): Promise<bigint>;
    submitInquiry(name: string, email: string, phone: string, eventType: string, preferredDate: string, message: string): Promise<InquiryId>;
}
