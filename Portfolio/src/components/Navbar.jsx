import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import ContactMailIcon from "@mui/icons-material/ContactMail";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { label: "Home", href: "#home", icon: <HomeIcon /> },
    { label: "About", href: "#about", icon: <PersonIcon /> },
    { label: "Projects", href: "#projects", icon: <WorkIcon /> },
    { label: "Education", href: "#education", icon: <SchoolIcon /> },
    { label: "Contact", href: "#contact", icon: <ContactMailIcon /> },
  ];

  const drawer = (
    <Box sx={{ width: 200, height: "100vh", overflow: "hidden" }}>
      <Box sx={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        p: 2,
        bgcolor: "primary.main",
        color: "white"
      }}>
        <Typography variant="h6" fontWeight="bold" noWrap>
          My Portfolio
        </Typography>
        <IconButton onClick={handleDrawerToggle} sx={{ color: "white" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      
      <List sx={{ p: 2, overflow: "auto", maxHeight: "calc(100vh - 140px)" }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              href={item.href}
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "primary.light",
                  color: "white",
                  "& .MuiListItemIcon-root": {
                    color: "white",
                  }
                }
              }}
            >
              <ListItemIcon sx={{ color: "primary.main" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{
                  fontWeight: 500,
                  fontSize: "1.1rem"
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={2}
        sx={{ 
          backgroundColor: "#3b89c9ff",
          // Mobile: full width, Desktop: fixed width
          width: { xs: "100%", md: 1360 },
          // Desktop positioning
          left: { xs: 0, md: 7 },
          right: { xs: 0, md: "auto" },
          // Center on mobile, fixed position on desktop
          mx: { xs: 0, md: 0 },
        }}
      >
        <Toolbar 
          sx={{ 
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 0.4, sm: 3, md: 0.4 },
            minHeight: { xs: "56px", sm: "64px" },
            // Desktop: full width of AppBar, Mobile: full width
            width: "100%",
          }}
        >
          <Typography 
            variant="h6" 
            fontWeight="bold" 
            color="white"
            sx={{ 
              fontSize: { xs: "1.1rem", sm: "1.2rem", md: "1.25rem" },
              whiteSpace: "nowrap",
              overflow: "hidden",
              px: { xs: 0.4, sm: 3, md: 0.4 },
              textOverflow: "ellipsis",
              maxWidth: { xs: "140px", sm: "none" },
            }}
          >
            Portfolio
          </Typography>

          {isMobile ? (
            <IconButton
              aria-label="open sidebar"
              onClick={handleDrawerToggle}
              sx={{ color: "white" }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box 
              sx={{ 
                display: "flex", 
                gap: { xs: 1, sm: 1.5, md: 2 },
                flexWrap: "nowrap",
                // Move buttons slightly to the left for better alignment
                mr: { md: 1 }
              }}
            >
              {navItems.map((item) => (
                <Button 
                  key={item.label} 
                  href={item.href}
                  variant="text"
                  sx={{
                    fontWeight: 500,
                    color: "white",
                    fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
                    px: { xs: 1, sm: 1.5, md: 1.8 },
                    py: 0.5,
                    minWidth: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      color: "#d4b9ccff",
                    }
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": {
            width: 200,
            maxWidth: "85vw",
          },
        }}
      >
        {drawer}
      </Drawer>

      <Toolbar sx={{ minHeight: { xs: "56px", sm: "64px" } }} />
    </>
  );
}