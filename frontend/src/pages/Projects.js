import { Table } from "antd";
import { useEffect, useState } from "react";
import api from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get("/projects").then(res => setProjects(res.data));
  }, []);

  return (
    <Table
      dataSource={projects}
      rowKey="id"
      columns={[
        { title: "Name", dataIndex: "name" },
        { title: "Description", dataIndex: "description" }
      ]}
    />
  );
}

export default Projects;
