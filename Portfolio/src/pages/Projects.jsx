import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Stack,
  IconButton,
  alpha,
  useTheme,
} from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import BuildIcon from "@mui/icons-material/Build";
import ApiIcon from "@mui/icons-material/Api";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import DashboardIcon from "@mui/icons-material/Dashboard";
import project from "../IMG/projec.jpg";

export default function Projects() {
  const theme = useTheme();

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 12, md: 10 },
        px: { xs: 1, sm: 3, md: 4, lg: 6, xl: 8 }, // Reduced mobile padding to increase width
        position: "relative",
        overflow: "hidden",
        maxWidth: "1400px",
        margin: "0 auto",
        marginTop: -22,
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(25, 118, 210, 0.08) 0%, transparent 70%)",
          zIndex: 0,
          animation: "float 6s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-20px)" },
          },
        }}
      />
      
      <Box
        sx={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(156, 39, 176, 0.06) 0%, transparent 70%)",
          zIndex: 0,
          animation: "float 8s ease-in-out infinite 1s",
        }}
      />

      {/* SECTION TITLE */}
      <Box sx={{ position: "relative", zIndex: 1, mb: { xs: 6, md: 8 }, textAlign: "center" }}>
        <Typography
          variant="h2"
          fontWeight={900}
          sx={{
            mb: 0.1,
            fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" }, // Reduced mobile font size
            background: "linear-gradient(90deg, #b319d2ff, #ddd3dfff, #f38021ff)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: -5,
            animation: "shine 3s ease-in-out infinite",
            "@keyframes shine": {
              "0%, 100%": { backgroundPosition: "0% center" },
              "50%": { backgroundPosition: "100% center" },
            },
          }}
        >
          Featured Projects
        </Typography>
      </Box>

      {/* PROJECTS GRID */}
      <Grid
        container
        spacing={4}
        justifyContent="center"
        sx={{ position: "relative", zIndex: 1 }}
      >
        {/* PROJECT 1: Ram 360 */}
        <Grid item xs={12} sm={10} md={6} lg={6}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              width: { xs: "100%", sm: "80%" }, // Full width on mobile, 80% on sm+
              marginLeft: "auto",
              marginRight: "auto",
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                borderColor: alpha("#667eea", 0.3),
                boxShadow: `
                  0 20px 40px ${alpha("#667eea", 0.1)},
                  0 10px 20px ${alpha("#667eea", 0.05)}
                `,
              },
            }}
          >
            {/* Gradient Top Border */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
              }}
            />

            <CardContent sx={{ p: { xs: 2, md: 3 }, height: "100%" }}>
              {/* Project Header */}
              <Stack 
                direction="row" 
                spacing={1.5} // Reduced spacing for mobile
                alignItems="flex-start" 
                sx={{ mb: 2 }}
              >
                <Box
                  sx={{
                    p: 1.2, // Reduced padding for mobile
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #667eea20 0%, #764ba220 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <DashboardIcon sx={{ color: "#667eea", fontSize: { xs: 22, md: 28 } }} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack 
                    direction={{ xs: "column", sm: "row" }} 
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={{ xs: 0.5, sm: 1.5 }}
                    sx={{ mb: 0.5 }}
                  >
                    <Typography 
                      variant="h5" 
                      fontWeight={700} 
                      sx={{ 
                        color: "#667eea",
                        fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.375rem" } // Reduced mobile font size
                      }}
                    >
                      Ram 360
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: "text.secondary",
                        fontWeight: 500,
                        fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" } // Reduced mobile font size
                      }}
                    >
                      Reliability Engineering Platform
                    </Typography>
                  </Stack>
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0, mt: 0.5 }}>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#667eea", 0.1),
                      "&:hover": { background: alpha("#667eea", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <GitHubIcon sx={{ color: "#667eea", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#764ba2", 0.1),
                      "&:hover": { background: alpha("#764ba2", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <LaunchIcon sx={{ color: "#764ba2", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                </Stack>
              </Stack>

              {/* Project Description */}
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 2.5,
                  lineHeight: 1.6, // Reduced line height for mobile
                  fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" }, // Reduced mobile font size
                }}
              >
                Developed MIL-HDBK-217 reliability modules with advanced analytics dashboards, 
                implemented comprehensive bug fixes, and optimized data handling processes for 
                enhanced system performance and user experience.
              </Typography>

              {/* Tags */}
              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" flexWrap="wrap" useFlexGap sx={{ gap: 0.5 }}> {/* Reduced gap for mobile */}
                  <Chip
                    label="React"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" }, // Reduced mobile font size
                      height: 28, // Reduced height for mobile
                      background: alpha("#667eea", 0.1),
                      color: "#667eea",
                      "&:hover": { background: alpha("#667eea", 0.2) },
                    }}
                  />
                  <Chip
                    label="Material-UI"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#9c27b0", 0.1),
                      color: "#9c27b0",
                      "&:hover": { background: alpha("#9c27b0", 0.2) },
                    }}
                  />
                  <Chip
                    label="Chart.js"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#4caf50", 0.1),
                      color: "#4caf50",
                      "&:hover": { background: alpha("#4caf50", 0.2) },
                    }}
                  />
                  <Chip
                    label="Bootstrap"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#1976d2", 0.1),
                      color: "#1976d2",
                      "&:hover": { background: alpha("#1976d2", 0.2) },
                    }}
                  />
                </Stack>
              </Box>

              {/* Key Features */}
              <Box>
                <Typography 
                  variant="subtitle2" 
                  fontWeight={600} 
                  sx={{ 
                    color: "text.primary", 
                    mb: 1,
                    fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" } // Reduced mobile font size
                  }}
                >
                  Key Features:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "text.secondary",
                    lineHeight: 1.6,
                    fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" } // Reduced mobile font size
                  }}
                >
                  • MIL-HDBK-217 compliance • Interactive dashboards • Data visualization • Performance optimization
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* PROJECT 2: AVIAR Platform */}
        <Grid item xs={12} sm={10} md={6} lg={6}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              width: { xs: "100%", sm: "80%" }, // Full width on mobile, 80% on sm+
              marginLeft: "auto",
              marginRight: "auto",
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                borderColor: alpha("#f5576c", 0.3),
                boxShadow: `
                  0 20px 40px ${alpha("#f5576c", 0.1)},
                  0 10px 20px ${alpha("#f5576c", 0.05)}
                `,
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: "linear-gradient(90deg, #f093fb 0%, #f5576c 100%)",
              }}
            />

            <CardContent sx={{ p: { xs: 2, md: 3 }, height: "100%" }}>
              <Stack 
                direction="row" 
                spacing={1.5}
                alignItems="flex-start" 
                sx={{ mb: 2 }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #f093fb20 0%, #f5576c20 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ApiIcon sx={{ color: "#f5576c", fontSize: { xs: 22, md: 28 } }} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack 
                    direction={{ xs: "column", sm: "row" }} 
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={{ xs: 0.5, sm: 1.5 }}
                    sx={{ mb: 0.5 }}
                  >
                    <Typography 
                      variant="h5" 
                      fontWeight={700} 
                      sx={{ 
                        color: "#f5576c",
                        fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.375rem" }
                      }}
                    >
                      AVIAR Platform
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: "text.secondary",
                        fontWeight: 500,
                        fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                      }}
                    >
                      Enterprise Frontend Solution
                    </Typography>
                  </Stack>
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0, mt: 0.5 }}>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#f093fb", 0.1),
                      "&:hover": { background: alpha("#f093fb", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <GitHubIcon sx={{ color: "#f093fb", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#f5576c", 0.1),
                      "&:hover": { background: alpha("#f5576c", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <LaunchIcon sx={{ color: "#f5576c", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                </Stack>
              </Stack>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 2.5,
                  lineHeight: 1.6,
                  fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" },
                }}
              >
                Built and maintained a scalable frontend architecture using React with reusable 
                component libraries and seamless REST API integration for enterprise applications.
              </Typography>

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" flexWrap="wrap" useFlexGap sx={{ gap: 0.5 }}>
                  <Chip
                    label="React"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#2196f3", 0.1),
                      color: "#2196f3",
                      "&:hover": { background: alpha("#2196f3", 0.2) },
                    }}
                  />
                  <Chip
                    label="Material-UI"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#9c27b0", 0.1),
                      color: "#9c27b0",
                      "&:hover": { background: alpha("#9c27b0", 0.2) },
                    }}
                  />
                  <Chip
                    label="REST API"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#4caf50", 0.1),
                      color: "#4caf50",
                      "&:hover": { background: alpha("#4caf50", 0.2) },
                    }}
                  />
                  <Chip
                    label="Redux"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#ff9800", 0.1),
                      color: "#ff9800",
                      "&:hover": { background: alpha("#ff9800", 0.2) },
                    }}
                  />
                </Stack>
              </Box>

              <Box>
                <Typography 
                  variant="subtitle2" 
                  fontWeight={600} 
                  sx={{ 
                    color: "text.primary", 
                    mb: 1,
                    fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" }
                  }}
                >
                  Key Features:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "text.secondary",
                    lineHeight: 1.6,
                    fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                  }}
                >
                  • Reusable component library • API integration • State management • Scalable architecture
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* PROJECT 3: RedaStudio */}
        <Grid item xs={12} sm={10} md={6} lg={6}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              width: { xs: "100%", sm: "80%" }, // Full width on mobile, 80% on sm+
              marginLeft: "auto",
              marginRight: "auto",
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                borderColor: alpha("#4facfe", 0.3),
                boxShadow: `
                  0 20px 40px ${alpha("#4facfe", 0.1)},
                  0 10px 20px ${alpha("#4facfe", 0.05)}
                `,
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: "linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)",
              }}
            />

            <CardContent sx={{ p: { xs: 2, md: 3 }, height: "100%" }}>
              <Stack 
                direction="row" 
                spacing={1.5}
                alignItems="flex-start" 
                sx={{ mb: 2 }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #4facfe20 0%, #00f2fe20 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <SmartphoneIcon sx={{ color: "#00f2fe", fontSize: { xs: 22, md: 28 } }} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack 
                    direction={{ xs: "column", sm: "row" }} 
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={{ xs: 0.5, sm: 1.5 }}
                    sx={{ mb: 0.5 }}
                  >
                    <Typography 
                      variant="h5" 
                      fontWeight={700} 
                      sx={{ 
                        color: "#4facfe",
                        fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.375rem" }
                      }}
                    >
                      RedaStudio
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: "text.secondary",
                        fontWeight: 500,
                        fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                      }}
                    >
                      Boutique E-commerce Website
                    </Typography>
                  </Stack>
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0, mt: 0.5 }}>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#4facfe", 0.1),
                      "&:hover": { background: alpha("#4facfe", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <GitHubIcon sx={{ color: "#4facfe", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#00f2fe", 0.1),
                      "&:hover": { background: alpha("#00f2fe", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <LaunchIcon sx={{ color: "#00f2fe", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                </Stack>
              </Stack>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 2.5,
                  lineHeight: 1.6,
                  fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" },
                }}
              >
                Designed and developed a fully responsive, branded e-commerce website with modern 
                UI/UX principles using Tailwind CSS, optimized for performance and user engagement.
              </Typography>

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" flexWrap="wrap" useFlexGap sx={{ gap: 0.5 }}>
                  <Chip
                    label="React"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#2196f3", 0.1),
                      color: "#2196f3",
                      "&:hover": { background: alpha("#2196f3", 0.2) },
                    }}
                  />
                  <Chip
                    label="Tailwind CSS"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#06b6d4", 0.1),
                      color: "#06b6d4",
                      "&:hover": { background: alpha("#06b6d4", 0.2) },
                    }}
                  />
                  <Chip
                    label="Framer Motion"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#ff0080", 0.1),
                      color: "#ff0080",
                      "&:hover": { background: alpha("#ff0080", 0.2) },
                    }}
                  />
                  <Chip
                    label="Bootstrap"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#7950f2", 0.1),
                      color: "#7950f2",
                      "&:hover": { background: alpha("#7950f2", 0.2) },
                    }}
                  />
                </Stack>
              </Box>

              <Box>
                <Typography 
                  variant="subtitle2" 
                  fontWeight={600} 
                  sx={{ 
                    color: "text.primary", 
                    mb: 1,
                    fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" }
                  }}
                >
                  Key Features:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "text.secondary",
                    lineHeight: 1.6,
                    fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                  }}
                >
                  • Fully responsive design • Modern UI/UX • Performance optimized • E-commerce ready
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* PROJECT 4: Apartment Management */}
        <Grid item xs={12} sm={10} md={6} lg={6}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              width: { xs: "100%", sm: "80%" }, // Full width on mobile, 80% on sm+
              marginLeft: "auto",
              marginRight: "auto",
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                borderColor: alpha("#43e97b", 0.3),
                boxShadow: `
                  0 20px 40px ${alpha("#43e97b", 0.1)},
                  0 10px 20px ${alpha("#43e97b", 0.05)}
                `,
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)",
              }}
            />

            <CardContent sx={{ p: { xs: 2, md: 3 }, height: "100%" }}>
              <Stack 
                direction="row" 
                spacing={1.5}
                alignItems="flex-start" 
                sx={{ mb: 2 }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #43e97b20 0%, #38f9d720 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <BuildIcon sx={{ color: "#38f9d7", fontSize: { xs: 22, md: 28 } }} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack 
                    direction={{ xs: "column", sm: "row" }} 
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={{ xs: 0.5, sm: 1.5 }}
                    sx={{ mb: 0.5 }}
                  >
                    <Typography 
                      variant="h5" 
                      fontWeight={700} 
                      sx={{ 
                        color: "#43e97b",
                        fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.375rem" }
                      }}
                    >
                      Apartment Management
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: "text.secondary",
                        fontWeight: 500,
                        fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                      }}
                    >
                      Property Management System
                    </Typography>
                  </Stack>
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0, mt: 0.5 }}>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#43e97b", 0.1),
                      "&:hover": { background: alpha("#43e97b", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <GitHubIcon sx={{ color: "#43e97b", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{
                      background: alpha("#38f9d7", 0.1),
                      "&:hover": { background: alpha("#38f9d7", 0.2) },
                      fontSize: { xs: 16, md: 20 }
                    }}
                  >
                    <LaunchIcon sx={{ color: "#38f9d7", fontSize: { xs: 16, md: 20 } }} />
                  </IconButton>
                </Stack>
              </Stack>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 2.5,
                  lineHeight: 1.6,
                  fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" },
                }}
              >
                Implemented comprehensive UI components and resolved API integration issues 
                to enhance frontend stability and user experience for property management system.
              </Typography>

              <Box sx={{ mb: 2.5 }}>
                <Stack direction="row" flexWrap="wrap" useFlexGap sx={{ gap: 0.5 }}>
                  <Chip
                    label="React"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#2196f3", 0.1),
                      color: "#2196f3",
                      "&:hover": { background: alpha("#2196f3", 0.2) },
                    }}
                  />
                  <Chip
                    label="Node.js"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#8bc34a", 0.1),
                      color: "#8bc34a",
                      "&:hover": { background: alpha("#8bc34a", 0.2) },
                    }}
                  />
                  <Chip
                    label="MongoDB"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#4caf50", 0.1),
                      color: "#4caf50",
                      "&:hover": { background: alpha("#4caf50", 0.2) },
                    }}
                  />
                  <Chip
                    label="Express"
                    size="medium"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                      fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
                      height: 28,
                      background: alpha("#ff9800", 0.1),
                      color: "#ff9800",
                      "&:hover": { background: alpha("#ff9800", 0.2) },
                    }}
                  />
                </Stack>
              </Box>

              <Box>
                <Typography 
                  variant="subtitle2" 
                  fontWeight={600} 
                  sx={{ 
                    color: "text.primary", 
                    mb: 1,
                    fontSize: { xs: "0.875rem", sm: "0.9375rem", md: "1rem" }
                  }}
                >
                  Key Features:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "text.secondary",
                    lineHeight: 1.6,
                    fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9375rem" }
                  }}
                >
                  • API integration • Bug resolution • UI components • System stability
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Project Image with 95% Width Left-to-Right Animation */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 6,
          mb: 4,
          position: 'relative',
          height: '150px',
          width: '100%',
          overflow: 'visible',
        }}
      >
        <Box
          component="img"
          src={project}
          alt="Projects Illustration"
          sx={{
            animation: 'slide95 8s ease-in-out infinite',
            '@keyframes slide95': {
              '0%': {
                transform: 'translateX(-47.5%)',
              },
              '50%': {
                transform: 'translateX(47.5%)',
              },
              '100%': {
                transform: 'translateX(-47.5%)',
              },
            },
            boxShadow: `
              0 0 30px ${alpha(theme.palette.primary.main, 0.4)},
              0 0 60px ${alpha(theme.palette.secondary.main, 0.3)},
              0 0 90px ${alpha('#9c27b0', 0.2)}
            `,
            border: `3px solid transparent`,
            background: `linear-gradient(${theme.palette.background.paper}, ${theme.palette.background.paper}) padding-box,
                        linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.main}) border-box`,
            transition: 'all 0.5s ease',
            '&:hover': {
              animationPlayState: 'paused',
              transform: 'scale(1.1)',
              boxShadow: `
                0 0 40px ${alpha(theme.palette.primary.main, 0.6)},
                0 0 80px ${alpha(theme.palette.secondary.main, 0.5)},
                0 0 120px ${alpha('#9c27b0', 0.4)}
              `,
            },
            // Make image responsive
            // width: { xs: 250, sm: 300, md: 340 },
            height: 'auto',
            objectFit: 'contain',
            borderRadius: 3,
          }}
        />
      </Box>
    </Box>
  );
}