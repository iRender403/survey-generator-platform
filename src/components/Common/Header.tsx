import { useNavigate, useLocation } from "react-router-dom";
import { Button, Avatar } from "antd";
import { ArrowLeftOutlined, EyeOutlined } from "@ant-design/icons";
import { Col, Row } from "antd";
export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    navigate("/");
  };
  const containerStyle = {
    maxWidth: "1600px",
    marginTop: "20px",
    margin: "0 auto",
    padding: "0 20px",
  };
  const avatar = "https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif";

  return (
    <div style={{...containerStyle,borderBottom:'1px solid #e8e8e8'}}>
      <Row justify="space-between" align="middle">
        <Col>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              border: "1px solid #e8e8e8",
            }}
          >
            <Button icon={<ArrowLeftOutlined />} shape="circle" size="small" onClick={goHome} />
            {/* 编辑器页面显示预览按钮 */}
            {location.pathname.startsWith("/editor") && (
              <Button
                icon={<EyeOutlined />}
                size="small"
                onClick={() => navigate("/preview")}
              >
                预览
              </Button>
            )}
            {/* 预览页面显示返回编辑器按钮 */}
            {location.pathname === "/preview" && (
              <Button
                icon={<ArrowLeftOutlined />}
                size="small"
                onClick={() => navigate("/editor")}
              >
                返回编辑器
              </Button>
            )}
          </div>
        </Col>
        <Col>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              border: "1px solid #e8e8e8",
            }}
          >
            <Avatar size={30} src={avatar} />
          </div>
        </Col>
      </Row>
    </div>
  );
}
