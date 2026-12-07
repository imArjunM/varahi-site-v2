import { ImageResponse } from "next/og";
import { MarigoldMark } from "@/lib/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(<MarigoldMark size={512} />, { width: 512, height: 512 });
}
