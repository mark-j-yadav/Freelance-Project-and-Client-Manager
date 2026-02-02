import SummaryCards from "../components/SummaryCards";
import EarningsChart from "../components/EarningsChart";
import PageWrapper from "../components/PageWrapper";

export default function Dashboard() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <SummaryCards />
      <div className="mt-8">
        <EarningsChart />
      </div>
    </PageWrapper>
  );
}
