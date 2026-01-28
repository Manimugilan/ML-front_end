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
  DialogActions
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
  Line
} from "recharts";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import { NETWORK_TARGETS } from "../constants";

export default function ComplianceValidation({ analytics, providers }) {
  const [openDetails, setOpenDetails] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);

  const handleOpenDetails = (provider) => {
    setSelectedProvider(provider);
    setOpenDetails(true);
  };

  const handleCloseDetails = () => {
    setOpenDetails(false);
    setSelectedProvider(null);
  };

  const getComplianceStatus = (score) => {
    if (score >= NETWORK_TARGETS.ACCESS_COMPLIANCE) {
      return { color: "success", icon: CheckCircleIcon, label: "Compliant" };
    } else if (score >= 85) {
      return { color: "warning", icon: WarningIcon, label: "At Risk" };
    }
    return { color: "error", icon: ErrorIcon, label: "Non-Compliant" };
  };

  const complianceStatus = getComplianceStatus(analytics.networkMetrics.accessCompliance);

  // Provider Compliance Details
  const providerCompliance = providers.map(p => ({
    ...p,
    compliant: p.cmsCertified && p.complianceScore >= NETWORK_TARGETS.ACCESS_COMPLIANCE
  }));

  const complianceTrend = [
    { month: "Jan", compliance: 92.1 },
    { month: "Feb", compliance: 92.8 },
    { month: "Mar", compliance: 93.2 },
    { month: "Apr", compliance: 93.8 },
    { month: "May", compliance: 94.0 },
    { month: "Jun", compliance: 94.2 }
  ];

  const memberRatioAnalysis = [
    { type: "Urban", current: 0.08, target: 0.05, status: "Good" },
    { type: "Suburban", current: 0.045, target: 0.05, status: "At Risk" },
    { type: "Rural", current: 0.025, target: 0.05, status: "Critical" }
  ];

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
        Network Adequacy Compliance Validation
      </Typography>

      {/* Compliance Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <CheckCircleIcon sx={{ color: "#4caf50" }} />
                <Typography color="textSecondary" variant="body2">
                  CMS Certified
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {providerCompliance.filter(p => p.cmsCertified).length}/{providers.length}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {((providerCompliance.filter(p => p.cmsCertified).length / providers.length) * 100).toFixed(1)}% of network
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <CheckCircleIcon sx={{ color: "#4caf50" }} />
                <Typography color="textSecondary" variant="body2">
                  Accepting Patients
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {providerCompliance.filter(p => p.acceptingPatients).length}/{providers.length}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Actively enrolling members
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <complianceStatus.icon sx={{ color: "#ff9800" }} />
                <Typography color="textSecondary" variant="body2">
                  Avg Compliance Score
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {(providerCompliance.reduce((sum, p) => sum + p.complianceScore, 0) / providers.length).toFixed(1)}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Target: {NETWORK_TARGETS.ACCESS_COMPLIANCE}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <complianceStatus.icon sx={{ color: "#ff9800" }} />
                <Typography color="textSecondary" variant="body2">
                  Network Status
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: "bold", color: "#ff9800" }}>
                {complianceStatus.label}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {analytics.networkMetrics.accessCompliance.toFixed(1)}% vs 95%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Compliance Trend */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Compliance Trend (6-Month)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={complianceTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[80, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="compliance"
                stroke="#8884d8"
                strokeWidth={2}
                name="Compliance %"
              />
              <Line
                type="monotone"
                dataKey={() => NETWORK_TARGETS.ACCESS_COMPLIANCE}
                stroke="#4caf50"
                strokeDasharray="5 5"
                strokeWidth={2}
                name="Target (95%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Provider-to-Member Ratio Analysis */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Provider-to-Member Ratio by Area
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={memberRatioAnalysis}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis label={{ value: "Ratio", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" fill="#8884d8" name="Current Ratio" />
              <Bar dataKey="target" fill="#82ca9d" name="Target Ratio" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Provider Compliance Details */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Individual Provider Compliance
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><strong>Provider</strong></TableCell>
                  <TableCell align="center"><strong>Compliance Score</strong></TableCell>
                  <TableCell align="center"><strong>CMS Certified</strong></TableCell>
                  <TableCell align="center"><strong>Accepting</strong></TableCell>
                  <TableCell align="center"><strong>Status</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {providerCompliance.map((provider) => {
                  const status = getComplianceStatus(provider.complianceScore);
                  return (
                    <TableRow key={provider.id}>
                      <TableCell>{provider.name}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center" }}>
                          <LinearProgress
                            variant="determinate"
                            value={provider.complianceScore}
                            sx={{ width: 60, mr: 1 }}
                          />
                          <Typography variant="body2">{provider.complianceScore}%</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={provider.cmsCertified ? "Yes" : "No"}
                          color={provider.cmsCertified ? "success" : "error"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={provider.acceptingPatients ? "Yes" : "No"}
                          color={provider.acceptingPatients ? "success" : "error"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={status.label}
                          color={status.color}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleOpenDetails(provider)}
                        >
                          Details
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

      {/* Compliance Recommendations */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Compliance Improvement Actions
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body2">
                <strong>Immediate (30 days):</strong> Establish care coordination agreements with all non-compliant providers
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Suburban Coverage:</strong> Increase provider-to-member ratio from 0.045 to 0.05 by adding capacity
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Rural Access:</strong> Implement telemedicine partnerships to improve rural member access to specialists
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Provider Activation:</strong> Work with 1 non-accepting provider (Wellness Clinic) to resume enrollment
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Monitoring:</strong> Establish quarterly compliance audits and monthly metric reviews
              </Typography>
            </li>
          </Box>
        </CardContent>
      </Card>

      {/* Provider Details Modal */}
      <Dialog open={openDetails} onClose={handleCloseDetails} maxWidth="sm" fullWidth>
        <DialogTitle>Provider Compliance Details</DialogTitle>
        <DialogContent>
          {selectedProvider && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Provider Name
                </Typography>
                <Typography variant="body1">{selectedProvider.name}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Compliance Score
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                  <LinearProgress
                    variant="determinate"
                    value={selectedProvider.complianceScore}
                    sx={{ flex: 1 }}
                  />
                  <Typography>{selectedProvider.complianceScore}%</Typography>
                </Box>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  CMS Certification
                </Typography>
                <Chip
                  label={selectedProvider.cmsCertified ? "Certified" : "Not Certified"}
                  color={selectedProvider.cmsCertified ? "success" : "error"}
                  sx={{ mt: 0.5 }}
                />
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Accepting Patients
                </Typography>
                <Chip
                  label={selectedProvider.acceptingPatients ? "Yes" : "No"}
                  color={selectedProvider.acceptingPatients ? "success" : "error"}
                  sx={{ mt: 0.5 }}
                />
              </Box>
              <Box>
                <Typography variant="subtitle2" color="textSecondary">
                  Quality Rating
                </Typography>
                <Typography variant="body1">{selectedProvider.qualityRating}/5</Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDetails}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
