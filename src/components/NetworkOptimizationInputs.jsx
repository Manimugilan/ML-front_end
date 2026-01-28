import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Divider
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TuneIcon from "@mui/icons-material/Tune";

export default function NetworkOptimizationInputs({ onSubmit, onInputChange, formData }) {
  const [expandedSection, setExpandedSection] = useState("location");

  const handleInputChange = (field, value) => {
    onInputChange({ ...formData, [field]: value });
  };

  const handleSliderChange = (field, value) => {
    handleInputChange(field, value);
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", display: "flex", alignItems: "center", gap: 1 }}>
        <TuneIcon /> Network Optimization Parameters
      </Typography>

      <Grid container spacing={3}>
        {/* Geographic Access Inputs */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", display: "flex", alignItems: "center", gap: 1 }}>
                <LocationOnIcon fontSize="small" /> Geographic Access
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Service Area */}
                <FormControl fullWidth>
                  <InputLabel>Service Area / State</InputLabel>
                  <Select
                    value={formData.serviceArea || ""}
                    label="Service Area / State"
                    onChange={(e) => handleInputChange("serviceArea", e.target.value)}
                  >
                    <MenuItem value="CA">California</MenuItem>
                    <MenuItem value="TX">Texas</MenuItem>
                    <MenuItem value="NY">New York</MenuItem>
                    <MenuItem value="FL">Florida</MenuItem>
                    <MenuItem value="IL">Illinois</MenuItem>
                    <MenuItem value="PA">Pennsylvania</MenuItem>
                    <MenuItem value="OH">Ohio</MenuItem>
                    <MenuItem value="ALL">All States</MenuItem>
                  </Select>
                </FormControl>

                {/* Drive Time Radius */}
                <Box>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: "500" }}>
                    Drive Time Radius (minutes): <strong>{formData.driveTimeRadius || 30}</strong>
                  </Typography>
                  <Slider
                    min={15}
                    max={60}
                    step={5}
                    value={formData.driveTimeRadius || 30}
                    onChange={(e, value) => handleSliderChange("driveTimeRadius", value)}
                    marks={[
                      { value: 15, label: "15" },
                      { value: 30, label: "30" },
                      { value: 45, label: "45" },
                      { value: 60, label: "60" }
                    ]}
                  />
                  <Typography variant="caption" color="textSecondary">
                    Standard CMS requirement is 30 minutes for primary care
                  </Typography>
                </Box>

                {/* Population Density */}
                <FormControl fullWidth>
                  <InputLabel>Population Density Focus</InputLabel>
                  <Select
                    value={formData.populationDensity || "mixed"}
                    label="Population Density Focus"
                    onChange={(e) => handleInputChange("populationDensity", e.target.value)}
                  >
                    <MenuItem value="urban">Urban</MenuItem>
                    <MenuItem value="rural">Rural</MenuItem>
                    <MenuItem value="mixed">Mixed</MenuItem>
                  </Select>
                </FormControl>

                {/* Specific Location */}
                <TextField
                  fullWidth
                  label="Specific County/City (Optional)"
                  placeholder="e.g., Cook County, Los Angeles"
                  value={formData.specificLocation || ""}
                  onChange={(e) => handleInputChange("specificLocation", e.target.value)}
                  size="small"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Quality & Compliance Inputs */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                ⭐ Quality & Compliance Standards
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Minimum Quality Rating */}
                <Box>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: "500" }}>
                    Minimum Hospital Quality Rating: <strong>{formData.minQualityRating || 3}</strong> stars
                  </Typography>
                  <Slider
                    min={1}
                    max={5}
                    step={0.5}
                    value={formData.minQualityRating || 3}
                    onChange={(e, value) => handleSliderChange("minQualityRating", value)}
                    marks={[
                      { value: 1, label: "1" },
                      { value: 3, label: "3" },
                      { value: 5, label: "5" }
                    ]}
                  />
                </Box>

                {/* Access Compliance Target */}
                <Box>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: "500" }}>
                    Access Compliance Target: <strong>{formData.accessComplianceTarget || 95}%</strong>
                  </Typography>
                  <Slider
                    min={85}
                    max={99}
                    step={1}
                    value={formData.accessComplianceTarget || 95}
                    onChange={(e, value) => handleSliderChange("accessComplianceTarget", value)}
                    marks={[
                      { value: 85, label: "85%" },
                      { value: 95, label: "95%" },
                      { value: 99, label: "99%" }
                    ]}
                  />
                  <Typography variant="caption" color="textSecondary">
                    CMS requirement: 95%+ for network adequacy
                  </Typography>
                </Box>

                {/* Provider-to-Member Ratio */}
                <TextField
                  fullWidth
                  label="Target Provider-to-Member Ratio"
                  placeholder="e.g., 1:500"
                  value={formData.providerRatio || "1:500"}
                  onChange={(e) => handleInputChange("providerRatio", e.target.value)}
                  size="small"
                  helperText="Standard CMS ratio: 1 provider per 500 members"
                />

                {/* Specialty Coverage */}
                <FormControl fullWidth>
                  <InputLabel>Specialty Priority</InputLabel>
                  <Select
                    value={formData.specialtyPriority || "primary"}
                    label="Specialty Priority"
                    onChange={(e) => handleInputChange("specialtyPriority", e.target.value)}
                  >
                    <MenuItem value="primary">Primary Care Only</MenuItem>
                    <MenuItem value="primary-specialty">Primary + Specialty</MenuItem>
                    <MenuItem value="comprehensive">Comprehensive Network</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Cost & Budget Inputs */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                💰 Cost & Budget Parameters
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Budget Constraint */}
                <TextField
                  fullWidth
                  label="Annual Network Budget"
                  placeholder="e.g., 50000000"
                  type="number"
                  value={formData.annualBudget || ""}
                  onChange={(e) => handleInputChange("annualBudget", parseFloat(e.target.value))}
                  size="small"
                  InputProps={{ startAdornment: "$" }}
                  helperText="Total annual budget for provider network"
                />

                {/* Cost Reduction Target */}
                <Box>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: "500" }}>
                    Cost Reduction Target: <strong>{formData.costReductionTarget || 10}%</strong>
                  </Typography>
                  <Slider
                    min={0}
                    max={20}
                    step={1}
                    value={formData.costReductionTarget || 10}
                    onChange={(e, value) => handleSliderChange("costReductionTarget", value)}
                    marks={[
                      { value: 0, label: "0%" },
                      { value: 10, label: "10%" },
                      { value: 20, label: "20%" }
                    ]}
                  />
                  <Typography variant="caption" color="textSecondary">
                    Target savings: 8-12% is typical
                  </Typography>
                </Box>

                {/* Cost Per Member Per Month */}
                <TextField
                  fullWidth
                  label="Current PMPM (Per Member Per Month)"
                  placeholder="e.g., 450"
                  type="number"
                  value={formData.currentPmpm || ""}
                  onChange={(e) => handleInputChange("currentPmpm", parseFloat(e.target.value))}
                  size="small"
                  InputProps={{ startAdornment: "$" }}
                  helperText="Current medical cost per member per month"
                />

                {/* Payment Model */}
                <FormControl fullWidth>
                  <InputLabel>Reimbursement Model</InputLabel>
                  <Select
                    value={formData.paymentModel || "ffs"}
                    label="Reimbursement Model"
                    onChange={(e) => handleInputChange("paymentModel", e.target.value)}
                  >
                    <MenuItem value="ffs">Fee-for-Service</MenuItem>
                    <MenuItem value="capitated">Capitated</MenuItem>
                    <MenuItem value="hybrid">Hybrid/Bundled</MenuItem>
                    <MenuItem value="value-based">Value-Based</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Network Size & Member Inputs */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                👥 Network Scope
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Total Members */}
                <TextField
                  fullWidth
                  label="Total Covered Members"
                  placeholder="e.g., 100000"
                  type="number"
                  value={formData.totalMembers || ""}
                  onChange={(e) => handleInputChange("totalMembers", parseInt(e.target.value))}
                  size="small"
                  helperText="Total number of covered members in network"
                />

                {/* Current Network Size */}
                <TextField
                  fullWidth
                  label="Current Number of Providers"
                  placeholder="e.g., 500"
                  type="number"
                  value={formData.currentProviders || ""}
                  onChange={(e) => handleInputChange("currentProviders", parseInt(e.target.value))}
                  size="small"
                  helperText="Current contracted providers"
                />

                {/* Member Satisfaction Priority */}
                <FormControl fullWidth>
                  <InputLabel>Member Satisfaction Priority</InputLabel>
                  <Select
                    value={formData.satisfactionPriority || "balanced"}
                    label="Member Satisfaction Priority"
                    onChange={(e) => handleInputChange("satisfactionPriority", e.target.value)}
                  >
                    <MenuItem value="cost">Cost Control First</MenuItem>
                    <MenuItem value="balanced">Balanced</MenuItem>
                    <MenuItem value="access">Access/Choice First</MenuItem>
                  </Select>
                </FormControl>

                {/* Network Strategy */}
                <FormControl fullWidth>
                  <InputLabel>Optimization Strategy</InputLabel>
                  <Select
                    value={formData.strategy || "optimize"}
                    label="Optimization Strategy"
                    onChange={(e) => handleInputChange("strategy", e.target.value)}
                  >
                    <MenuItem value="contract-reduction">Reduce Contracts</MenuItem>
                    <MenuItem value="optimize">Optimize Existing</MenuItem>
                    <MenuItem value="expand">Expand Network</MenuItem>
                    <MenuItem value="specialty-focus">Specialty Focus</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Box sx={{ mt: 4, display: "flex", gap: 2, justifyContent: "center" }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSubmit}
          sx={{ px: 4, py: 1.5 }}
        >
          Analyze Network
        </Button>
        <Button
          variant="outlined"
          color="primary"
          size="large"
          onClick={() => {
            // Reset form
            onInputChange({
              driveTimeRadius: 30,
              minQualityRating: 3,
              accessComplianceTarget: 95,
              costReductionTarget: 10,
              satisfactionPriority: "balanced",
              strategy: "optimize"
            });
          }}
        >
          Reset
        </Button>
      </Box>

      {/* Summary Card */}
      <Card sx={{ mt: 3, bgcolor: "#f5f5f5" }}>
        <CardContent>
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 1 }}>
            📋 Current Configuration
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 1 }}>
            <Typography variant="body2">
              <strong>Service Area:</strong> {formData.serviceArea || "Not selected"}
            </Typography>
            <Typography variant="body2">
              <strong>Drive Time:</strong> {formData.driveTimeRadius || 30} min
            </Typography>
            <Typography variant="body2">
              <strong>Min Quality:</strong> {formData.minQualityRating || 3} stars
            </Typography>
            <Typography variant="body2">
              <strong>Access Target:</strong> {formData.accessComplianceTarget || 95}%
            </Typography>
            <Typography variant="body2">
              <strong>Cost Reduction:</strong> {formData.costReductionTarget || 10}%
            </Typography>
            <Typography variant="body2">
              <strong>Members:</strong> {formData.totalMembers || "Not specified"}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
