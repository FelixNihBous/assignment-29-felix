import { Card, Button } from 'antd';
import { useRouter } from 'next/router';

export default function StudentDetail({ student }) {
  const router = useRouter();

  if (!student) {
    return <div>Student not found</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <Card title={`Student Details - ${student.name}`}>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Class:</strong> {student.class_name}</p>
        <p><strong>Major:</strong> {student.major}</p>
        <Button onClick={() => router.back()}>Back</Button>
      </Card>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch('https://course.summitglobal.id/students');
    const data = await res.json();
    const students = data.body?.data || [];
    const student = students.find(s => s.id === parseInt(params.id));
    return {
      props: {
        student: student || null,
      },
    };
  } catch (error) {
    console.error('Failed to fetch student:', error);
    return {
      props: {
        student: null,
      },
    };
  }
}
