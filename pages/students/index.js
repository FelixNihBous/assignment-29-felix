import { Table, Button } from 'antd';
import { useRouter } from 'next/router';

export default function Students({ students }) {
  const router = useRouter();

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Class',
      dataIndex: 'class_name',
      key: 'class_name',
    },
    {
      title: 'Major',
      dataIndex: 'major',
      key: 'major',
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => (
        <Button
          type="primary"
          onClick={() => router.push(`/students/${record.id}`)}
        >
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Student List</h1>
      <Table dataSource={students} columns={columns} rowKey="id" />
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch('https://course.summitglobal.id/students');
    const data = await res.json();
    const students = data.body?.data || [];
    return {
      props: {
        students,
      },
    };
  } catch (error) {
    console.error('Failed to fetch students:', error);
    return {
      props: {
        students: [],
      },
    };
  }
}
