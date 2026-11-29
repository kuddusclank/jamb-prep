import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BrowserAccountBoundary } from "@/components/browser-account-boundary";
import DownloadClient from "./download-client";

export const metadata: Metadata = {
  ...pageMetadata(
    "Download JAMBPrep for Windows, Android & iOS — Offline UTME CBT App",
    "Download JAMBPrep by LecternIQ for Windows 10/11 PCs, school ICT labs, Android phones, and iPhone/iPad. Practice UTME past questions offline with real 8-key JAMB CBT keyboard controls.",
    "/download/",
    true
  ),
};

export default function DownloadPage() {
  return (
    <BrowserAccountBoundary mode="public">
      <DownloadClient />
    </BrowserAccountBoundary>
  );
}
