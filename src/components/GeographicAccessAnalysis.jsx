import React from "react";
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
  LinearProgress,
  Chip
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
import { NETWORK_TARGETS } from "../constants";

export default function GeographicAccessAnalysis({ data }) {
  const getAccessStatus = (coverage) => {
    if (coverage >= NETWORK_TARGETS.ACCESS_COMPLIANCE) {
      return { color: "success", label: "Compliant" };
    } else if (coverage >= 85) {
      return { color: "warning", label: "At Risk" };
    }
    return { color: "error", label: "Non-Compliant" };
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
        30-Minute Drive Time Accessibility Analysis
      </Typography>

      {/* Geographic Coverage by Area */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Coverage by Geographic Area
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><strong>Area</strong></TableCell>
                  <TableCell align="center"><strong>Access Coverage</strong></TableCell>
                  <TableCell align="center"><strong>Avg Travel Time</strong></TableCell>
                  <TableCell align="center"><strong>Providers</strong></TableCell>
                  <TableCell align="center"><strong>Status</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.geographicAreas.map((area) => {
                  const status = getAccessStatus(area.coverage);
                  return (
                    <TableRow key={area.area}>
                      <TableCell>{area.area}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Box sx={{ width: 60 }}>
                            <LinearProgress
                              variant="determinate"
                              value={area.coverage}
                              sx={{
                                bgcolor: "#e0e0e0",
                                "& .MuiLinearProgress-bar": {
                                  bgcolor: area.coverage >= NETWORK_TARGETS.ACCESS_COMPLIANCE
                                    ? "#4caf50"
                                    : area.coverage >= 85
                                    ? "#ff9800"
                                    : "#f44336"
                                }
                              }}
                            />
                          </Box>
                          <Typography variant="body2">{area.coverage}%</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">{area.travelTime} min</TableCell>
                      <TableCell align="center">{area.providers}</TableCell>
                      <TableCell align="center">
                        <Chip
                          label={status.label}
                          color={status.color}
                          size="small"
                          variant="outlined"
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

      {/* Access by Zone Chart */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Access Coverage by Zone Type
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                {
                  zone: "Urban",
                  coverage: data.accessByZone.URBAN.coverage,
                  travelTime: data.accessByZone.URBAN.avgTime
                },
                {
                  zone: "Suburban",
                  coverage: data.accessByZone.SUBURBAN.coverage,
                  travelTime: data.accessByZone.SUBURBAN.avgTime
                },
                {
                  zone: "Rural",
                  coverage: data.accessByZone.RURAL.coverage,
                  travelTime: data.accessByZone.RURAL.avgTime
                }
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" />
              <YAxis yAxisId="left" label={{ value: "Coverage %", angle: -90, position: "insideLeft" }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                label={{ value: "Travel Time (min)", angle: 90, position: "insideRight" }}
              />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="coverage" fill="#8884d8" name="Coverage (%)" />
              <Bar yAxisId="right" dataKey="travelTime" fill="#ff7c7c" name="Avg Travel Time (min)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Compliance Summary */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            30-Minute Drive Time Compliance Summary
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 2 }}>
            <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
              <Typography variant="body2" color="textSecondary">
                Compliant Areas (≥95%)
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                {data.geographicAreas.filter(a => a.coverage >= NETWORK_TARGETS.ACCESS_COMPLIANCE).length} of {data.geographicAreas.length}
              </Typography>
            </Box>
            <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
              <Typography variant="body2" color="textSecondary">
                Average Network Coverage
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#2196f3" }}>
                {(data.geographicAreas.reduce((sum, a) => sum + a.coverage, 0) / data.geographicAreas.length).toFixed(1)}%
              </Typography>
            </Box>
            <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
              <Typography variant="body2" color="textSecondary">
                Average Drive Time
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "#2196f3" }}>
                {(data.geographicAreas.reduce((sum, a) => sum + a.travelTime, 0) / data.geographicAreas.length).toFixed(1)} minutes
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Access Optimization Recommendations
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body2">
                <strong>Queens Area:</strong> Add 1 specialist provider to improve coverage from 92% to 97%
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Bronx Area:</strong> Consider opening an urgent care facility to reduce average travel time from 28 to 18 minutes
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Staten Island Area:</strong> Establish partnership with Wellness Clinic Network or add new provider to meet 95%+ target
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Rural Coverage:</strong> Telemedicine expansion can supplement physical access, reducing travel burden
              </Typography>
            </li>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
