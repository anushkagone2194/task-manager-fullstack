import { Layout, Menu } from "antd";
import { Link } from "react-router-dom";

const { Header, Content } = Layout;

function MainLayout({ children }) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <Menu theme="dark" mode="horizontal">
          <Menu.Item key="tasks">
            <Link to="/">Tasks</Link>
          </Menu.Item>
          <Menu.Item key="users">
            <Link to="/users">Users</Link>
          </Menu.Item>
          <Menu.Item key="projects">
            <Link to="/projects">Projects</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: "24px" }}>
        {children}
      </Content>
    </Layout>
  );
}

export default MainLayout;
