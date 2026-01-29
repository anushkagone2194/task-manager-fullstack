import { Table, Button, Modal, Form, Input, Select } from "antd";
import { useEffect, useState } from "react";
import api from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    api.get("/tasks").then(res => setTasks(res.data));
    api.get("/projects").then(res => setProjects(res.data));
    api.get("/users").then(res => setUsers(res.data));
  };

  const handleSubmit = (values) => {
    api.post("/tasks", {
      title: values.title,
      status: values.status,
      priority: values.priority,
      project: { id: values.projectId },
      assignedTo: { id: values.userId }
    }).then(() => {
      setOpen(false);
      loadData();
    });
  };

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Status", dataIndex: "status" },
    { title: "Priority", dataIndex: "priority" },
    { title: "Project", render: t => t.project.name },
    { title: "Assigned To", render: t => t.assignedTo.name }
  ];

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)} style={{ marginBottom: 16 }}>
        Add Task
      </Button>

      <Table dataSource={tasks} columns={columns} rowKey="id" />

      <Modal open={open} footer={null} onCancel={() => setOpen(false)} title="Create Task">
        <Form onFinish={handleSubmit} layout="vertical">
          <Form.Item name="title" label="Title" required>
            <Input />
          </Form.Item>

          <Form.Item name="status" label="Status" required>
            <Select>
              <Select.Option value="OPEN">OPEN</Select.Option>
              <Select.Option value="IN_PROGRESS">IN_PROGRESS</Select.Option>
              <Select.Option value="DONE">DONE</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="priority" label="Priority" required>
            <Select>
              <Select.Option value="HIGH">HIGH</Select.Option>
              <Select.Option value="MEDIUM">MEDIUM</Select.Option>
              <Select.Option value="LOW">LOW</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="projectId" label="Project" required>
            <Select>
              {projects.map(p => (
                <Select.Option key={p.id} value={p.id}>{p.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="userId" label="Assign To" required>
            <Select>
              {users.map(u => (
                <Select.Option key={u.id} value={u.id}>{u.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Save
          </Button>
        </Form>
      </Modal>
    </>
  );
}

export default Tasks;
