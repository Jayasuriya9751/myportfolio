import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Chip,
  useTheme,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import GradeIcon from "@mui/icons-material/Grade";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import graduation from "../IMG/graduation.jpg";

const Education = () => {
  const theme = useTheme();

  return (
    <Box
      id="education"
      sx={{
        px: { xs: 1, sm: 3, md: 4 },
        py: { xs: 4, md: 8 },
        maxWidth: 1300,
        mx: "auto",
        mt: { xs: -9, md: -8 },
        marginTop: { xs: 0, md: -20 }, // Fixed: Remove excessive negative margin on mobile
        // marginTop: -10, // Fixed: Remove excessive negative margin on mobile
      }}
    >
      <Box 
        sx={{ 
          position: "relative", 
          zIndex: 1, 
          mb: { xs: 7, md: 8 }, // Reduced bottom margin on mobile
          textAlign: "center" 
        }}
      >
        <Typography
          variant="h2"
          fontWeight={900}
          sx={{
            mb: 2,
            fontSize: { xs: "1.75rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" }, // Smaller font on mobile
            background: "linear-gradient(90deg, #b319d2ff, #ddd3dfff, #f38021ff)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: -4,
            mb :{xs:0.5} ,
            animation: "shine 3s ease-in-out infinite",
            "@keyframes shine": {
              "0%, 100%": { backgroundPosition: "0% center" },
              "50%": { backgroundPosition: "100% center" },
            },
          }}
        >
          Education
        </Typography>
      </Box>

      {/* CARD */}
      <Paper
        elevation={4}
        sx={{
          p: { xs: 2, sm: 3, md: 4 }, // Responsive padding
          borderRadius: 3,
          overflow: "hidden",
          position: "relative",
          marginLeft: "auto",
          marginRight: "auto",
          maxWidth: { xs: "95%", md: 1000 }, // Reduced width on mobile
          marginBottom: { xs: 3, md: 0 }, // Added bottom margin on mobile
        }}
      >
        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center"> {/* Responsive spacing */}
          {/* LEFT CONTENT */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: "flex", alignItems: "center", mb: { xs: 2, md: 3 } }}> {/* Responsive margin */}
              <SchoolIcon
                sx={{ 
                  fontSize: { xs: 28, md: 32 }, // Responsive icon size
                  color: "primary.main", 
                  mr: 2 
                }}
              />
              <Box>
                <Typography 
                  variant="h5" 
                  fontWeight={600}
                  sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" } }} // Responsive font
                >
                  Computer Science Engineering
                </Typography>
                <Typography 
                  variant="h6" 
                  color="primary"
                  sx={{ fontSize: { xs: "1rem", md: "1.25rem" } }} // Responsive font
                >
                  Arunai Engineering College
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: { xs: 2, md: 3 } }} /> {/* Responsive margin */}

            <Grid container spacing={{ xs: 2, md: 3 }}> {/* Responsive spacing */}
              <Grid item xs={12} sm={6}>
                <Box sx={{ display: "flex", mb: 2, alignItems: "center" }}>
                  <LocationOnIcon sx={{ mr: 1.5, fontSize: { xs: 20, md: 24 } }} /> {/* Responsive icon */}
                  <Typography sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}> {/* Responsive font */}
                    <strong>Location:</strong> Tiruvannamalai
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <CalendarTodayIcon sx={{ mr: 1.5, fontSize: { xs: 20, md: 24 } }} /> {/* Responsive icon */}
                  <Typography sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}> {/* Responsive font */}
                    <strong>Duration:</strong> 2021 – 2024
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ display: "flex", mb: 2, alignItems: "center" }}>
                  <GradeIcon sx={{ mr: 1.5, fontSize: { xs: 20, md: 24 } }} /> {/* Responsive icon */}
                  <Typography sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}> {/* Responsive font */}
                    <strong>CGPA:</strong> 7.87
                  </Typography>
                </Box>
                <Chip 
                  label="Completed" 
                  color="success" 
                  size="small" 
                  sx={{ fontSize: { xs: "0.75rem", md: "0.875rem" } }} // Responsive chip font
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: { xs: 2, md: 3 } }} /> {/* Responsive margin */}

            <Typography sx={{ mb: 2, fontSize: { xs: "0.9rem", md: "1rem" } }}> {/* Responsive font */}
              <strong>About:</strong> Graduated with Honors. Specialized in
              Computer Science Engineering.
            </Typography>

            {/* <Typography 
              fontWeight={600} 
              mb={1}
              sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }} // Responsive font
            >
              Key Subjects:
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              <Chip 
                label="Data Structures" 
                size="small" 
                sx={{ fontSize: { xs: "0.7rem", md: "0.875rem" } }} // Responsive chip font
              />
              <Chip 
                label="Java" 
                size="small" 
                sx={{ fontSize: { xs: "0.7rem", md: "0.875rem" } }} // Responsive chip font
              />
              <Chip 
                label="Web Development" 
                size="small" 
                sx={{ fontSize: { xs: "0.7rem", md: "0.875rem" } }} // Responsive chip font
              />
              <Chip 
                label="DBMS" 
                size="small" 
                sx={{ fontSize: { xs: "0.7rem", md: "0.875rem" } }} // Responsive chip font
              />
              <Chip 
                label="Cloud Computing" 
                size="small" 
                sx={{ fontSize: { xs: "0.7rem", md: "0.875rem" } }} // Responsive chip font
              />
            </Box> */}
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              justifyContent: {
                xs: "center",
                sm: "center",
                md: "flex-end",
              },
              alignItems: "center",
              position: "relative",
              mt: { xs: 2, md: 0 }, // Added top margin on mobile
            }}
          >
            <Box
              component="img"
              src={graduation}
              alt="Graduation"
              sx={{
                width: { xs: 180, sm: 220, md: 280 }, // Responsive image size
                height: { xs: 180, sm: 220, md: 280 }, // Responsive image size
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid",
                borderColor: "primary.main",
                position: "relative",
                zIndex: 2,
                boxShadow: theme.shadows[8],

                /* FLOAT ANIMATION */
                animation: "float 6s ease-in-out infinite",
                "@keyframes float": {
                  "0%, 100%": {
                    transform: "translateY(0)",
                  },
                  "50%": {
                    transform: "translateY(-10px)",
                  },
                },

                /* GLOW EFFECT */
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: "-12px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(25,118,210,.25), rgba(156,39,176,.15), transparent 70%)",
                  zIndex: -1,
                  animation: "glow 4s ease-in-out infinite",
                },

                "@keyframes glow": {
                  "0%,100%": { opacity: 0.6 },
                  "50%": { opacity: 1 },
                },

                /* HOVER - Desktop only */
                "@media (hover: hover) and (pointer: fine)": {
                  "&:hover": {
                    transform: "scale(1.05)",
                    animation: "none",
                    boxShadow: `0 0 35px rgba(156,39,176,.5), ${theme.shadows[12]}`,
                  },
                },
                
                /* Mobile tap feedback */
                "@media (hover: none)": {
                  "&:active": {
                    transform: "scale(0.98)",
                  },
                },
                
                transition: "all .4s ease",
              }}
            />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Education;