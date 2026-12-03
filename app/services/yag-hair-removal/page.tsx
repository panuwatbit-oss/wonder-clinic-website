import type { Metadata } from "next";
import { ServiceDetailPage } from "../../components/ServiceDetailPage";
import { serviceDetails } from "../service-detail-data";

export const metadata: Metadata = { title: "Quanta YAG Laser กำจัดขน | The Wonder Clinic", description: "Quanta YAG Laser เทคโนโลยี Long-pulsed Nd:YAG 1064 nm จากอิตาลี พร้อม Zimmer Cryo 6 เพื่อวางแผนลดเส้นขนระยะยาวตามสภาพผิวและวงจรเส้นขนของแต่ละบุคคล" };
export default function Page() { return <ServiceDetailPage service={serviceDetails["yag-hair-removal"]} />; }
