"use client";
import { Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  function handleLogout() {
    localStorage.removeItem("token");
    router.replace("/login");
  }
  return (
    <Button
      variant="outlined"
      color="secondary"
      size="small"
      startIcon={<LogoutIcon />}
      onClick={handleLogout}
      sx={{ ml: 2 }}
    >
      Sair
    </Button>
  );
}
