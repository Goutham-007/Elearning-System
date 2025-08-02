import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Collapse,
  Grid,
} from "@mui/material";
import api from "../../services/api";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [lessonsMap, setLessonsMap] = useState({});
  const [expandedCourseId, setExpandedCourseId] = useState(null);

  useEffect(() => {
    fetchAvailableCourses();
    fetchEnrolledCourses();
  }, []);

  const fetchAvailableCourses = async () => {
    try {
      const res = await api.get("/student/courses");
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching available courses", err);
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const res = await api.get("/student/mycourses");
      setEnrolledCourses(res.data);
    } catch (err) {
      console.error("Error fetching enrolled courses", err);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await api.post(`/student/courses/${courseId}/enroll`);
      alert("Enrolled successfully!");
      fetchEnrolledCourses();
    } catch (err) {
      console.error("Enrollment failed:", err.response || err.message);
      alert("Enrollment failed. Check console.");
    }
  };

  const toggleLessons = async (courseId) => {
    if (expandedCourseId === courseId) {
      setExpandedCourseId(null);
      return;
    }

    if (!lessonsMap[courseId]) {
      try {
        const res = await api.get(`/student/courses/${courseId}/lessons`);
        setLessonsMap((prev) => ({ ...prev, [courseId]: res.data }));
      } catch (err) {
        console.error("Error fetching lessons:", err);
        alert("Failed to load lessons.");
      }
    }
    setExpandedCourseId(courseId);
  };

  return (
    <Box p={3}>
     <Typography variant="h4" color="white" gutterBottom>
  Available Courses
</Typography>
<Grid container spacing={3}>
  {courses.map((course) => (
    <Grid item xs={12} sm={6} md={4} key={course.id}>
      <Card
        sx={{
          backgroundColor: "#333",
          color: "white",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {course.imageurl && (
          <CardMedia
            component="img"
            height="180"
            image={course.imageurl}
            alt={course.title}
            sx={{ objectFit: "cover" }}
          />
        )}
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" gutterBottom>
            {course.title}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            {course.description}
          </Typography>
          <Box sx={{ mt: "auto" }}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => handleEnroll(course.id)}
            >
              Enroll
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Grid>
  ))}
</Grid>
      <Typography variant="h4" color="white" mt={5}>
        Enrolled Courses
      </Typography>
      {enrolledCourses.map((course) => (
        <Card
          key={course.id}
          sx={{ my: 2, backgroundColor: "#222", color: "white" }}
        >
          <CardContent>
            <Typography variant="h6">{course.title}</Typography>
            <Button
              variant="outlined"
              sx={{ mt: 1 }}
              onClick={() => toggleLessons(course.id)}
            >
              {expandedCourseId === course.id ? "Hide Lessons" : "View Lessons"}
            </Button>

            <Collapse
              in={expandedCourseId === course.id}
              timeout="auto"
              unmountOnExit
            >
              <Box mt={2}>
                {(lessonsMap[course.id] || []).length > 0 ? (
                  lessonsMap[course.id].map((lesson) => (
                    <Card
                      key={lesson.id}
                      sx={{
                        mb: 2,
                        backgroundColor: "#444",
                        color: "white",
                        pl: 2,
                        pr: 2,
                        pt: 1,
                        pb: 1,
                      }}
                    >
                      <Typography variant="subtitle1">
                        • {lesson.title}
                      </Typography>
                      <Typography variant="body2" sx={{ ml: 2 }}>
                        {lesson.description}
                      </Typography>
                      {lesson.videoUrl && (
                        <Box sx={{ mt: 1, ml: 2 }}>
                          <Typography variant="caption" color="gray">
                            Video:
                          </Typography>
                          <a
                            href={lesson.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#90caf9",
                              textDecoration: "underline",
                              marginLeft: "0.5rem",
                            }}
                          >
                            Watch
                          </a>
                        </Box>
                      )}
                    </Card>
                  ))
                ) : (
                  <Typography variant="body2" sx={{ pl: 2, mt: 1 }}>
                    No lessons available.
                  </Typography>
                )}
              </Box>
            </Collapse>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
