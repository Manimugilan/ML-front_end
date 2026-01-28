import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Tab,
  Tabs,
  CircularProgress
} from "@mui/material";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import Layout from "../components/Layout";
import {
  fetchHospitals,
  fetchProviderAnalytics,
  fetchQualityMetrics,
  calculateCostSavings,
  fetchAccessAnalysis
} from "../api/hospitalApi";
import { NETWORK_TARGETS } from "../constants";
import GeographicAccessAnalysis from "../components/GeographicAccessAnalysis";
import QualityScoringComponent from "../components/QualityScoringComponent";
import ComplianceValidation from "../components/ComplianceValidation";
import CostImpactModeling from "../components/CostImpactModeling";
import NetworkOptimizationInputs from "../components/NetworkOptimizationInputs";

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

export default function NetworkOptimization({ onNavigate }) {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [qualityMetrics, setQualityMetrics] = useState(null);
  const [costScenarios, setCostScenarios] = useState(null);
  const [accessData, setAccessData] = useState(null);
  const [formData, setFormData] = useState({
    driveTimeRadius: 30,
    minQualityRating: 3,
    accessComplianceTarget: 95,
    costReductionTarget: 10,
    satisfactionPriority: "balanced",
    strategy: "optimize"
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [providerData, analyticsData, qualityData, costData, accessDataResponse] = await Promise.all([
          fetchHospitals(),
          fetchProviderAnalytics(),
          fetchQualityMetrics(),
          calculateCostSavings(),
          fetchAccessAnalysis()
        ]);
        
        setProviders(providerData);
        setAnalytics(analyticsData);
        setQualityMetrics(qualityData);
        setCostScenarios(costData);
        setAccessData(accessDataResponse);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load network data:", error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleInputChange = (newFormData) => {
    setFormData(newFormData);
  };

  const handleAnalyzeNetwork = async (data) => {
    setLoading(true);
    console.log("Analyzing network with parameters:", data);
    try {
      // Simulate processing with user inputs
      const [providerData, analyticsData, qualityData, costData, accessDataResponse] = await Promise.all([
        fetchHospitals(),
        fetchProviderAnalytics(),
        fetchQualityMetrics(),
        calculateCostSavings(),
        fetchAccessAnalysis()
      ]);
      
      setProviders(providerData);
      setAnalytics(analyticsData);
      setQualityMetrics(qualityData);
      setCostScenarios(costData);
      setAccessData(accessDataResponse);
      setTabValue(0); // Switch to dashboard tab
      setLoading(false);
    } catch (error) {
      console.error("Failed to analyze network:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
            Provider Network Optimization Tool
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Optimize provider networks to ensure 95%+ access compliance while reducing costs by 8-12%
          </Typography>
        </Box>

        {/* Input Form Section */}
        <Card sx={{ mb: 4, boxShadow: 2 }}>
          <CardContent>
            <NetworkOptimizationInputs 
              formData={formData}
              onInputChange={handleInputChange}
              onSubmit={handleAnalyzeNetwork}
            />
          </CardContent>
        </Card>

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        ) : (
          <>
            {/* Key Metrics Cards */}
            <Grid container spacing={3} sx={{ mb: 4, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Access Compliance
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                        {analytics?.networkMetrics.accessCompliance.toFixed(1)}%
                      </Typography>
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: "50%",
                          bgcolor: analytics?.networkMetrics.accessCompliance >= NETWORK_TARGETS.ACCESS_COMPLIANCE ? "#4caf50" : "#ff9800",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontSize: "12px",
                          fontWeight: "bold"
                        }}
                      >
                        {analytics?.networkMetrics.accessCompliance >= NETWORK_TARGETS.ACCESS_COMPLIANCE ? "✓ Target" : "⚠ Review"}
                      </Box>
                    </Box>
                    <Typography variant="caption" color="textSecondary">
                      Target: {NETWORK_TARGETS.ACCESS_COMPLIANCE}%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Avg Quality Score
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                      {analytics?.networkMetrics.averageQualityScore.toFixed(2)}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Threshold: {NETWORK_TARGETS.QUALITY_THRESHOLD}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Network Cost
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                      ${(analytics?.networkMetrics.networkCost / 1000).toFixed(0)}K
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Annual Network Cost
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Avg Travel Time
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                      {analytics?.networkMetrics.averageTravelTime.toFixed(1)} min
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Target: {NETWORK_TARGETS.MAX_DRIVE_TIME} minutes
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Tabs for Different Analysis Views */}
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
                <Tab label="Dashboard Overview" id="tab-0" />
                <Tab label="Geographic Access" id="tab-1" />
                <Tab label="Quality Scoring" id="tab-2" />
                <Tab label="Compliance Analysis" id="tab-3" />
                <Tab label="Cost Optimization" id="tab-4" />
              </Tabs>

              {/* Dashboard Overview Tab */}
              <TabPanel value={tabValue} index={0}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                          Cost Breakdown by Service Type
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={[
                                { name: "Inpatient", value: analytics?.costBreakdown.inpatient || 0 },
                                { name: "Outpatient", value: analytics?.costBreakdown.outpatient || 0 },
                                { name: "Emergency", value: analytics?.costBreakdown.emergency || 0 },
                                { name: "Specialty", value: analytics?.costBreakdown.specialty || 0 }
                              ]}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, value }) => `${name}: $${(value / 1000).toFixed(0)}K`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              <Cell fill="#FF8042" />
                              <Cell fill="#00C49F" />
                              <Cell fill="#FFBB28" />
                              <Cell fill="#0088FE" />
                            </Pie>
                            <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                          </PieChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                          Provider Distribution by Zone
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart
                            data={[
                              { zone: "Urban", providers: analytics?.geographicCoverage.urban || 0 },
                              { zone: "Suburban", providers: analytics?.geographicCoverage.suburban || 0 },
                              { zone: "Rural", providers: analytics?.geographicCoverage.rural || 0 }
                            ]}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="zone" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="providers" fill="#8884d8" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={12}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                          Quality Performance Distribution
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart
                            data={[
                              { quality: "Excellent", count: analytics?.complianceDetails.excellentQuality || 0 },
                              { quality: "Good", count: analytics?.complianceDetails.goodQuality || 0 },
                              { quality: "Acceptable", count: analytics?.complianceDetails.acceptableQuality || 0 }
                            ]}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="quality" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" fill="#82ca9d" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </TabPanel>

              {/* Geographic Access Tab */}
              <TabPanel value={tabValue} index={1}>
                {accessData && <GeographicAccessAnalysis data={accessData} />}
              </TabPanel>

              {/* Quality Scoring Tab */}
              <TabPanel value={tabValue} index={2}>
                {qualityMetrics && <QualityScoringComponent metrics={qualityMetrics} providers={providers} />}
              </TabPanel>

              {/* Compliance Analysis Tab */}
              <TabPanel value={tabValue} index={3}>
                {analytics && <ComplianceValidation analytics={analytics} providers={providers} />}
              </TabPanel>

              {/* Cost Impact Modeling Tab */}
              <TabPanel value={tabValue} index={4}>
                {costScenarios && <CostImpactModeling scenarios={costScenarios} providers={providers} />}
              </TabPanel>
            </Card>
          </>
        )}
      </Box>
    </Layout>
  );
}
