// views/PreviewView/index.tsx
import { useNavigate } from "react-router-dom";
import Header from "@/components/Common/Header";
import PreviewCanvas from "./PreviewCanvas";

export default function PreviewView() {

  const containerStyle = {
    maxWidth: "960px",
    margin: "0 auto",
    padding: "20px",
  };

  return (
    <div>
      <Header />
      <div style={containerStyle}>
        {/* 预览画布 */}
        <PreviewCanvas />
      </div>
    </div>
  );
}
