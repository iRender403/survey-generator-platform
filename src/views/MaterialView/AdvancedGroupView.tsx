import { Row, Col } from 'antd';
import { NavLink } from 'react-router-dom';
import Layout from './Layout';

export default function AdvancedGroupView() {
  const items = [
    {
      to: '/material/advanced/rating',
      name: '评分题',
    },
    {
      to: '/material/advanced/date',
      name: '日期/时间',
    },
  ];

  return (
    <Layout>
      <Row gutter={[12, 12]}>
        {items.map((item) => (
          <Col span={12} key={item.to}>
            <NavLink
              to={item.to}
              style={({ isActive }) => ({
                display: 'block',
                width: '100%',
                textAlign: 'center',
                padding: '4px 0',
                borderRadius: 'var(--border-radius-base)',
                backgroundColor: isActive ? 'var(--primary-color)' : 'var(--info-color)',
                color: '#fff',
              })}
            >
              {item.name}
            </NavLink>
          </Col>
        ))}
      </Row>
    </Layout>
  );
}
