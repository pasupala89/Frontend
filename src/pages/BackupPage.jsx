import InfrastructureDetailPage from "./InfrastructureDetailPage.jsx";
import infrastructurePages from "../data/infrastructurePages.js";

export default function BackupPage() {
  return (
    <InfrastructureDetailPage
      page={infrastructurePages.backup}
      testId="backup-page"
    />
  );
}
