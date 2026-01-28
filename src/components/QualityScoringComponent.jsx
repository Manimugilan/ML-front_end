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
  Rating,
  Chip,
  LinearProgress,
  Grid,
  Tabs,
  Tab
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { NETWORK_TARGETS, QUALITY_LEVELS } from "../constants";

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`quality-tabpanel-${index}`}
      aria-labelledby={`quality-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

export default function QualityScoringComponent({ metrics, providers }) {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const getQualityLevel = (rating) => {
    if (rating >= QUALITY_LEVELS.EXCELLENT.min) return QUALITY_LEVELS.EXCELLENT;
    if (rating >= QUALITY_LEVELS.GOOD.min && rating < QUALITY_LEVELS.GOOD.max) return QUALITY_LEVELS.GOOD;
    if (rating >= QUALITY_LEVELS.ACCEPTABLE.min && rating < QUALITY_LEVELS.ACCEPTABLE.max) return QUALITY_LEVELS.ACCEPTABLE;
    return QUALITY_LEVELS.NEEDS_IMPROVEMENT;
  };

  const getQualityColor = (rating) => {
    const level = getQualityLevel(rating);
    if (level.label === "Excellent") return "#4caf50";
    if (level.label === "Good") return "#8bc34a";
    if (level.label === "Acceptable") return "#ff9800";
    return "#f44336";
  };

  // Sort providers by quality rating
  const sortedProviders = [...providers].sort((a, b) => b.qualityRating - a.qualityRating);

  const qualityDistribution = [
    {
      category: "Excellent",
      count: providers.filter(p => p.qualityRating >= 4.5).length
    },
    {
      category: "Good",
      count: providers.filter(p => p.qualityRating >= 3.5 && p.qualityRating < 4.5).length
    },
    {
      category: "Acceptable",
      count: providers.filter(p => p.qualityRating >= 2.5 && p.qualityRating < 3.5).length
    }
  ];

  const radarData = [
    {
      measure: "Timely Treatment",
      value: metrics.coreQualityMeasures.timely_treatment,
      fullMark: 100
    },
    {
      measure: "Appropriate Care",
      value: metrics.coreQualityMeasures.appropriate_care,
      fullMark: 100
    },
    {
      measure: "Infection Control",
      value: metrics.coreQualityMeasures.infection_control,
      fullMark: 100
    },
    {
      measure: "Patient Safety",
      value: metrics.coreQualityMeasures.patient_safety,
      fullMark: 100
    }
  ];

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: "bold" }}>
        Provider Quality Scoring & Assessment
      </Typography>

      {/* Quality Metrics Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Patient Satisfaction
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {metrics.patientSatisfaction}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Readmission Rate
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold", color: "#f44336" }}>
                {metrics.readmissionRate}%
              </Typography>
              <Typography variant="caption" color="textSecondary">
                (Lower is better)
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Mortality Rate
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold", color: "#f44336" }}>
                {metrics.mortalityRate}%
              </Typography>
              <Typography variant="caption" color="textSecondary">
                (Lower is better)
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Min Quality Threshold
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {NETWORK_TARGETS.QUALITY_THRESHOLD}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                (Stars required)
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quality Tabs */}
      <Card>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "#f5f5f5"
          }}
        >
          <Tab label="Core Quality Measures" id="quality-tab-0" />
          <Tab label="Provider Rankings" id="quality-tab-1" />
          <Tab label="Quality Distribution" id="quality-tab-2" />
        </Tabs>

        {/* Core Quality Measures Tab */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                    Quality Measure Performance
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="measure" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Performance" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                    Detailed Metrics
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {Object.entries(metrics.coreQualityMeasures).map(([key, value]) => (
                      <Box key={key}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                          <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
                            {key.replace(/_/g, " ")}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                            {value}%
                          </Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={value} />
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Provider Rankings Tab */}
        <TabPanel value={tabValue} index={1}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><strong>Rank</strong></TableCell>
                  <TableCell><strong>Provider Name</strong></TableCell>
                  <TableCell align="center"><strong>Quality Rating</strong></TableCell>
                  <TableCell align="center"><strong>Star Rating</strong></TableCell>
                  <TableCell align="center"><strong>Quality Level</strong></TableCell>
                  <TableCell align="center"><strong>CMS Certified</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedProviders.map((provider, index) => {
                  const qualityLevel = getQualityLevel(provider.qualityRating);
                  return (
                    <TableRow key={provider.id}>
                      <TableCell><strong>#{index + 1}</strong></TableCell>
                      <TableCell>{provider.name}</TableCell>
                      <TableCell align="center">
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.5,
                            p: 1,
                            borderRadius: 1,
                            bgcolor: getQualityColor(provider.qualityRating) + "20"
                          }}
                        >
                          <Typography sx={{ fontWeight: "bold", color: getQualityColor(provider.qualityRating) }}>
                            {provider.qualityRating}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Rating value={provider.starRating} readOnly size="small" />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={qualityLevel.label}
                          color={
                            qualityLevel.label === "Excellent"
                              ? "success"
                              : qualityLevel.label === "Good"
                              ? "info"
                              : qualityLevel.label === "Acceptable"
                              ? "warning"
                              : "error"
                          }
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={provider.cmsCertified ? "Yes" : "No"}
                          color={provider.cmsCertified ? "success" : "error"}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Quality Distribution Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                    Quality Category Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={qualityDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                    Quality Summary
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {qualityDistribution.map((item) => (
                      <Box key={item.category}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                          <Typography variant="body2">{item.category}</Typography>
                          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                            {item.count} providers
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={(item.count / providers.length) * 100}
                        />
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Card>

      {/* Quality Recommendations */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
            Quality Improvement Recommendations
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body2">
                <strong>High Performers:</strong> Leverage Advanced Medical Institute and City Care Hospital as quality leaders for best practice sharing
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Support Program:</strong> Establish quality improvement initiatives for providers below 4.0 rating
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Readmission Focus:</strong> Implement care coordination programs targeting 30-day readmission reduction
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                <strong>Patient Satisfaction:</strong> Current satisfaction at {metrics.patientSatisfaction}% - develop targeted engagement strategies
              </Typography>
            </li>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
