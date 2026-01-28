import { Grid, Card, CardContent, Typography } from "@mui/material";

const kpis = [
  { label: "CMS Compliance", value: "96%" },
  { label: "Avg Travel Time", value: "24 min" },
  { label: "Network Cost Saved", value: "11%" },
  { label: "Hospitals Selected", value: "128" }
];

export default function KpiCards() {
  return (
    <Grid container spacing={3}>
      {kpis.map(kpi => (
        <Grid item xs={12} md={3} key={kpi.label}>
          <Card elevation={4}>
            <CardContent>
              <Typography variant="subtitle2" color="textSecondary">
                {kpi.label}
              </Typography>
              <Typography variant="h4">
                {kpi.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
