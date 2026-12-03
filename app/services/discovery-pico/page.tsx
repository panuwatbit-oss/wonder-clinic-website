import type { Metadata } from "next";
import { ServiceDetailPage } from "../../components/ServiceDetailPage";
import { serviceDetails } from "../service-detail-data";

export const metadata: Metadata = { title: "Discovery PICO Laser | The Wonder Clinic", description: "Discovery PICO เทคโนโลยี Picosecond Laser จากอิตาลี ดูแลเม็ดสี รอยดำและหลุมสิวบางประเภท พร้อมการประเมินผิวและวางแผนการรักษาโดยแพทย์ที่ The Wonder Clinic" };
export default function Page() { return <ServiceDetailPage service={serviceDetails["discovery-pico"]} />; }

