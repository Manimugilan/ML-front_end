import Layout from "../components/Layout";
import KpiCards from "../components/KpiCards";
import HospitalTable from "../components/HospitalTable";
import ComplianceChart from "../components/ComplianceChart";

export default function Dashboard({ onNavigate }) {
  const hospitals = [
    {
      id: 1,
      name: "City Care Hospital",
      rating: 4.6,
      travel_time: 22,
      cost: 5400,
      cms: true
    }
  ];

  return (
    <Layout>
      <KpiCards />
      <ComplianceChart />
      <HospitalTable data={hospitals} />
    </Layout>
  );
}
