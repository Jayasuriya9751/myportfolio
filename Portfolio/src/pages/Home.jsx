import React from "react";
import { Box, Typography, Button, Avatar } from "@mui/material";
import profile from "../IMG/profile.jpg";
import computer from "../IMG/mern.jpg";
import Jayasuriya from "../IMG/Jayasuriya .pdf";

function Home() {
  return (
    <Box
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
     
        py: { xs: 1.0, md: 10 },
        px: { xs: 1.2, sm: 2 },
        mt: { xs: -10, md: -9 },
      }}
    >
      {/* MAIN CARD with Simple Bloom Effect */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 900,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 1, md: 4 },
          p: { xs: 2, md: 4 },
          borderRadius: { xs: 3, md: 4 },
          background: "#fff",
          boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
          position: "relative",
          transition: "all 0.4s ease",
          
          // Bloom effect on hover
          '&:hover': {
            boxShadow: `
              0 20px 60px rgba(156, 39, 176, 0.3),
              0 0 0 1px rgba(156, 39, 176, 0.1),
              0 0 100px rgba(25, 118, 210, 0.1)
            `,
            transform: "translateY(-3px) scale(1.005)",
            
            // Subtle gradient bloom background
            '&::before': {
              opacity: 1,
            },
          },
          
          // Bloom background overlay
          '&::before': {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: "inherit",
            background: "radial-gradient(circle at center, rgba(156,39,176,0.1) 0%, transparent 70%)",
            opacity: 0,
            transition: "opacity 0.6s ease",
            zIndex: 0,
            pointerEvents: "none",
          },
        }}
      >
        {/* LEFT CONTENT */}
        <Box
          sx={{
            flex: 1.4,
            display: "flex",
            flexDirection: "column",
            gap: { xs: 1, md: 1.5 },
            position: "relative",
            zIndex: 1,
          }}
        >
          <Avatar
            src={profile}
            alt="Jayasuriya V"
            sx={{
              width: { xs: 60, md: 120 },
              height: { xs: 60, md: 135 },
              border: "3px solid",
              borderColor: "primary.main",
              transition: "transform 0.3s ease",
              '&:hover': {
                transform: "scale(1.05)",
              },
            }}
          />

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1rem", md: "2.4rem" },
              lineHeight: 1.2,
              background: "linear-gradient(90deg, #1976d2, #9c27b0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Hi, I'm Jayasuriya V
          </Typography>

          <Typography
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.75rem", md: "1.1rem" },
              color: "primary.main",
            }}
          >
            Frontend Developer
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "0.7rem", md: "0.9rem" },
              px: 1,
              py: 0.8,
              borderRadius: 2,
              background: "rgba(25,118,210,0.08)",
              borderLeft: "3px solid",
              borderColor: "primary.main",
              maxWidth: 300,
              transition: "transform 0.3s ease",
              '&:hover': {
                transform: "translateX(3px)",
              },
            }}
          >
            <b>1+ Year Experience</b>
            <br />
            AVIAR Technology Services
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "0.65rem", md: "0.9rem" },
              px: 1,
              py: 0.8,
              borderRadius: 2,
              background:
                "linear-gradient(90deg, rgba(25,118,210,0.12), rgba(156,39,176,0.12))",
              maxWidth: 320,
              transition: "transform 0.3s ease",
              '&:hover': {
                transform: "translateX(3px)",
              },
            }}
          >
            •Javascript • HTML • CSS • React • React Native • MUI • MongoDB
          </Typography>

          <Button
            variant="contained"
            href="#projects"
            sx={{
              mt: 0.5,
              fontSize: { xs: "0.7rem", md: "0.85rem" },
              px: { xs: 2.5, md: 0.1 },
              py: { xs: 0.6, md: 1 },
              width: "fit-content",
              // width: { md: 200 },
              borderRadius: 3,
              textTransform: "none",
              background: "linear-gradient(90deg, #1976d2, #9c27b0)",
              transition: "all 0.3s ease",
              '&:hover': {
                background: "linear-gradient(90deg, #9c27b0, #1976d2)",
                transform: "translateY(-2px)",
                boxShadow: "0 5px 15px rgba(156, 39, 176, 0.3)",
              },
            }}
          >
            View Work
          </Button>
        </Box>

        {/* RIGHT CONTENT */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: { xs: 1, md: 2 },
            flex: 1,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box
            component="img"
            src={computer}
            alt="MERN"
            sx={{
              width: { xs: 280, sm: 350, md: 340 },
              maxWidth: "100%",
              objectFit: "contain",
              borderRadius: 3,
              transition: "all 0.3s ease",
              '&:hover': {
                transform: "scale(1.02)",
                filter: "brightness(1.05)",
              },
            }}
          />

          <Button
            variant="contained"
            component="a"
            href={Jayasuriya}
            download="Jayasuriya_Resume.pdf"
            sx={{
              fontSize: { xs: "0.7rem", md: "0.85rem" },
              px: { xs: 0.4, md: 4 },
              py: { xs: 0.6, md: 1 },
              borderRadius: 3,
              textTransform: "none",
              background: "linear-gradient(90deg, #1976d2, #9c27b0)",
              transition: "all 0.3s ease",
              '&:hover': {
                background: "linear-gradient(90deg, #9c27b0, #1976d2)",
                transform: "translateY(-2px)",
                boxShadow: "0 5px 15px rgba(25, 118, 210, 0.3)",
              },
            }}
          >
            Download Resume
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Home;