export interface ExporterDetails {
  iecNumber: string;
  adCode: string;
  gstLut: string;
  companyName: string;
  address: string;
  panNumber: string;
}

export interface DocumentGenerationForm {
  exporterDetails: ExporterDetails;
  documentTypes: string[];
}