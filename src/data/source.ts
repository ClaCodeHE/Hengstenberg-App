/**
 * Schnittstelle zu den Daten. In Schritt 1 kommen die Daten aus den
 * eingebauten Testdaten (mockSource). Ab Schritt 2 kommt eine zweite
 * Umsetzung dazu, die dasselbe mit Microsoft Graph (OneDrive) macht.
 * Die Oberfläche merkt davon nichts.
 *
 * Regeln:
 * - Verschieben gibt es nicht.
 * - Löschen nur einzelner Dateien und nur nach Rückfrage in der Oberfläche.
 *   OneDrive legt gelöschte Dateien in den Papierkorb (wiederherstellbar).
 * - Bearbeitete Bilder und PDFs werden als neue Datei gespeichert, das Original bleibt.
 * - Nur Notizen, die die App selbst erstellt hat, werden ersetzt. OneDrive
 *   hebt dabei die ältere Fassung im Versionsverlauf auf.
 */
import type { Customer, CustomerDetail, FileItem, JobDetail, UploadTarget } from "../lib/types";
import { mockSource } from "./mockSource";

export type Progress = (fraction: number) => void;

export interface DataSource {
  /** Kurzer Hinweis für die Oberfläche, z. B. "Testdaten". */
  label: string;
  listCustomers(): Promise<Customer[]>;
  getCustomer(customer: string): Promise<CustomerDetail>;
  getJob(customer: string, job: string): Promise<JobDetail>;
  /** Dateien einer Kategorie. Für "Ohne Kategorie" bitte JobDetail nutzen. */
  listCategoryFiles(customer: string, job: string, categoryId: string): Promise<FileItem[]>;
  /** Legt einen leeren Kundenordner an. */
  createCustomer(name: string): Promise<void>;
  /** Legt einen Auftragsordner mit allen Kategorie-Ordnern an. */
  createJob(customer: string, job: string): Promise<void>;
  /** Lädt eine Datei hoch. Existiert der Name schon, wird umbenannt, nie überschrieben. */
  uploadFile(target: UploadTarget, file: File, fileName: string, onProgress: Progress): Promise<FileItem>;
  /** Holt den Inhalt einer Datei (zum Bearbeiten). */
  getFileContent(file: FileItem): Promise<Blob>;
  /** Speichert eine neue Datei im selben Ordner wie `original`. Gleicher Name → wird umbenannt. */
  uploadNextTo(original: FileItem, content: Blob, fileName: string, onProgress: Progress): Promise<FileItem>;
  /** Ersetzt den Inhalt einer Datei. Nur für Notizen der App. */
  replaceFile(file: FileItem, content: Blob, onProgress: Progress): Promise<FileItem>;
  /** Löscht eine einzelne Datei (OneDrive: in den Papierkorb). */
  deleteFile(file: FileItem): Promise<void>;
}

export const dataSource: DataSource = mockSource;
