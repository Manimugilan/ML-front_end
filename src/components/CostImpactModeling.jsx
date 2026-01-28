import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import WarningIcon from "@mui/icons-material/Warning";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { NETWORK_TARGETS } from "../constants";

export default function CostImpactModeling({ scenarios, providers }) {
  const [openScenario, setOpenScenario] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState(null);

  const handleOpenScenario = (scenario, key) => {
    setSelectedScenario({ ...scenario, key });
    setOpenScenario(true);
  };

  const handleCloseScenario = () => {
    setOpenScenario(false);
    setSelectedScenario(null);
  };

  const getCostStatus = (savings) => {
    if (savings >= NETWORK_TARGETS.COST_REDUCTION_TARGET) {
      return { color: "success", icon: CheckCircleIcon, label: "Target Met" };
    } else if (savings >= 8) {
      return { color: "info", icon: TrendingDownIcon, label: "Good" };
    } else if (savings >= 5) {
      return { color: "warning", icon: WarningIcon, label: "Minimal" };
    }
    return { color: "error", icon: WarningIcon, label: "Insufficient" };
  };

  // Prepare scenario comparison data
  const scenarioData = [
    {
      name: "Current",
      cost: scenarios.current.totalCost,
      compliance: scenarios.current.complianceScore,
      savings: 0
    },
    {
      name: "Scenario 1",
      cost: scenarios.scenario1.totalCost,
      compliance: scenarios.scenario1.complianceScore,
      savings: scenarios.scenario1.savings
    },
    {
      name: "Scenario 2",
      cost: scenarios.scenario2.totalCost,
      compliance: scenarios.scenario2.complianceScore,
      savings: scenarios.scenario2.savings
    },
    {
      name: "Scenario 3",
      cost: scenarios.scenario3.totalCost,
      compliance: scenarios.scenario3.complianceScore,
      savings: scenarios.scenario3.savings
    }
  ];

  // Cost-Compliance Tradeoff Analysis
  const tradeoffData = scenarioData.map(s => ({
    scenario: s.name,
    cost: s.cost,
    compliance: s.compliance
  }));

  // Provider cost impact
  const providerCosts = providers
    .map(p => ({
      name: p.name.substring(0, 20),
      cost: p.annualCost / 1000,
      quality: p.qualityRating,
      members: p.patientVolume
    }))
    .sort((a, b) => b.cost - a.cost);

  const complianceRiskMatrix = [
    { scenario: "Current", cost: 361200, compliance: 94.2, risk: "Low" },
    { scenario: "Scenario 1", cost: 324300, compliance: 91.5, risk: "Medium" },
    { scenario: "Scenario 2", cost: 282600, compliance: 87.8, risk: "High" },
    { scenario: "Scenario 3", cost: 322800, compliance: 93.1, risk: "Low-Medium" }
  ];

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
        Cost Impact Modeling & Optimization
      </Typography>

      {/* Cost Target Card */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Cost Reduction Target
              </Typography>
              <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mb: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  8-12%
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Annual savings goal
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={50} />
              <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: "block" }}>
                Required reduction: $28,896 - $43,344 annually
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Current Network Cost
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                ${(scenarios.current.totalCost / 1000).toFixed(0)}K
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Annual expenditure across {providers.length} providers
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Scenario Comparison */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Optimization Scenarios Comparison
          </Typography>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={scenarioData}
              margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis yAxisId="left" label={{ value: "Cost ($)", angle: -90, position: "insideLeft" }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                label={{ value: "Compliance (%)", angle: 90, position: "insideRight" }}
              />
              <Tooltip
                formatter={(value, name) => {
                  if (name === "cost") return `$${(value / 1000).toFixed(0)}K`;
                  return `${value}%`;
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="cost" fill="#ff7c7c" name="Network Cost" />
              <Bar yAxisId="right" dataKey="compliance" fill="#8884d8" name="Compliance %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Scenario Analysis */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Scenario Details
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><strong>Scenario</strong></TableCell>
                  <TableCell align="center"><strong>Total Cost</strong></TableCell>
                  <TableCell align="center"><strong>Annual Savings</strong></TableCell>
                  <TableCell align="center"><strong>Savings %</strong></TableCell>
                  <TableCell align="center"><strong>Compliance</strong></TableCell>
                  <TableCell align="center"><strong>Providers Removed</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { label: "Current Network", key: "current" },
                  { label: "Scenario 1", key: "scenario1" },
                  { label: "Scenario 2", key: "scenario2" },
                  { label: "Scenario 3", key: "scenario3" }
                ].map((item) => {
                  const scenario = scenarios[item.key];
                  const status = getCostStatus(scenario.savingsPercent);
                  return (
                    <TableRow key={item.key}>
                      <TableCell><strong>{item.label}</strong></TableCell>
                      <TableCell align="center">
                        ${(scenario.totalCost / 1000).toFixed(0)}K
                      </TableCell>
                      <TableCell align="center">
                        {scenario.savings > 0 ? (
                          <Box sx={{ color: "#4caf50", fontWeight: "bold" }}>
                            ${(scenario.savings / 1000).toFixed(1)}K
                          </Box>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell align="center">
                        {scenario.savingsPercent > 0 ? (
                          <Box sx={{ color: "#4caf50", fontWeight: "bold" }}>
                            {scenario.savingsPercent.toFixed(1)}%
                          </Box>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={`${scenario.complianceScore}%`}
                          color={
                            scenario.complianceScore >= NETWORK_TARGETS.ACCESS_COMPLIANCE
                              ? "success"
                              : scenario.complianceScore >= 85
                              ? "warning"
                              : "error"
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        {scenario.removedProviders && scenario.removedProviders.length > 0
                          ? scenario.removedProviders.length
                          : "None"}
                      </TableCell>
                      <TableCell align="center">
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleOpenScenario(scenario, item.key)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Provider Cost Analysis */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Provider Cost Breakdown (Top Contributors)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={providerCosts}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis label={{ value: "Annual Cost ($K)", angle: -90, position: "insideLeft" }} />
              <Tooltip formatter={(value) => `$${value}K`} />
              <Bar dataKey="cost" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Cost-Compliance Tradeoff */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Cost-Compliance Tradeoff Analysis
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tradeoffData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="scenario" />
              <YAxis yAxisId="left" label={{ value: "Cost ($)", angle: -90, position: "insideLeft" }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                label={{ value: "Compliance (%)", angle: 90, position: "insideRight" }}
              />
              <Tooltip
                formatter={(value, name) => {
                  if (name === "cost") return `$${(value / 1000).toFixed(0)}K`;
                  return `${value}%`;
                }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="cost"
                stroke="#ff7c7c"
                strokeWidth={2}
                name="Network Cost"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="compliance"
                stroke="#8884d8"
                strokeWidth={2}
                name="Compliance %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Risk Matrix */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Compliance Risk Matrix
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><strong>Scenario</strong></TableCell>
                  <TableCell align="center"><strong>Annual Cost</strong></TableCell>
                  <TableCell align="center"><strong>Compliance Score</strong></TableCell>
                  <TableCell align="center"><strong>Risk Level</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {complianceRiskMatrix.map((item) => {
                  let riskColor = "#4caf50";
                  if (item.risk.includes("High")) riskColor = "#f44336";
                  else if (item.risk.includes("Medium")) riskColor = "#ff9800";
                  
                  return (
                    <TableRow key={item.scenario}>
                      <TableCell><strong>{item.scenario}</strong></TableCell>
                      <TableCell align="center">${(item.cost / 1000).toFixed(0)}K</TableCell>
                      <TableCell align="center">{item.compliance}%</TableCell>
                      <TableCell align="center">
                        <Chip
                          label={item.risk}
                          sx={{ bgcolor: riskColor, color: "white" }}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Cost Optimization Recommendations
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body2">
                <strong>Optimal Scenario:</strong> Scenario 1 achieves 10.2% cost savings ($36.9K) with minimal compliance impact (91.5%)
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>High Risk:</strong> Scenario 2 achieves 21.8% savings but drops compliance to 87.8%, below threshold
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Provider Optimization:</strong> Focus on top 3 cost drivers (City Care $64.8K, Advanced Medical $69.6K, County General $57.6K)
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Quality-Cost Balance:</strong> Scenario 3 reduces cost by 10.6% while maintaining 93.1% compliance - strong candidate
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Implementation:</strong> Phase savings over 6 months to monitor impact on member satisfaction and utilization
              </Typography>
            </li>
          </Box>
        </CardContent>
      </Card>

      {/* Scenario Details Dialog */}
      <Dialog open={openScenario} onClose={handleCloseScenario} maxWidth="sm" fullWidth>
        <DialogTitle>Scenario Analysis Details</DialogTitle>
        <DialogContent>
          {selectedScenario && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Total Network Cost
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  ${(selectedScenario.totalCost / 1000).toFixed(0)}K
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Annual Savings
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                  ${(selectedScenario.savings / 1000).toFixed(1)}K ({selectedScenario.savingsPercent.toFixed(1)}%)
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Network Compliance Score
                </Typography>
                <Chip
                  label={`${selectedScenario.complianceScore}%`}
                  color={
                    selectedScenario.complianceScore >= NETWORK_TARGETS.ACCESS_COMPLIANCE
                      ? "success"
                      : selectedScenario.complianceScore >= 85
                      ? "warning"
                      : "error"
                  }
                />
              </Box>
              {selectedScenario.removedProviders && selectedScenario.removedProviders.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>
                    Providers Removed
                  </Typography>
                  <List dense>
                    {selectedScenario.removedProviders.map((providerId) => {
                      const provider = providers.find(p => p.id === providerId);
                      return (
                        <ListItem key={providerId}>
                          <ListItemText
                            primary={provider?.name}
                            secondary={`Annual Cost: $${(provider?.annualCost / 1000).toFixed(1)}K`}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseScenario}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
