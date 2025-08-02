import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  CardMedia,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import api from "../../services/api";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    instructor: "",
    imageurl: "", 
  });

  const [lessonDialogOpen, setLessonDialogOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [lessonData, setLessonData] = useState({
    title: "",
    description: "",
    videoUrl: "",
  });

  const fetchCourses = async () => {
    const res = await api.get("/admin/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenDialog = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData(course);
    } else {
      setEditingCourse(null);
      setFormData({
        title: "",
        description: "",
        category: "",
        instructor: "",
        imageurl: "",
      });
    }
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  const handleSubmit = async () => {
    if (editingCourse) {
      await api.put(`/admin/courses/${editingCourse.id}`, formData);
    } else {
      await api.post("/admin/courses", formData);
    }
    fetchCourses();
    handleCloseDialog();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await api.delete(`/admin/courses/${id}`);
      setCourses((prevCourses) => prevCourses.filter((course) => course.id !== id));
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  const handleLessonOpen = (courseId) => {
    setSelectedCourseId(courseId);
    setLessonData({ title: "", description: "", videoUrl: "" });
    setLessonDialogOpen(true);
  };

  const handleLessonClose = () => {
    setLessonDialogOpen(false);
  };

  const handleLessonSubmit = async () => {
    await api.post(`/admin/courses/${selectedCourseId}/lessons`, lessonData);
    setLessonDialogOpen(false);
    fetchCourses();
  };

  return (
    <Box p={4}>
      <Typography variant="h4" mb={2}>
        Admin Dashboard
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpenDialog()}
        sx={{ mb: 2 }}
      >
        Add New Course
      </Button>

      <List component={Paper}>
        {courses.map((course) => (
          <Box key={course.id} sx={{ borderBottom: "1px solid #444", p: 2 }}>
            <ListItem
              alignItems="flex-start"
              secondaryAction={
                <>
                  <IconButton onClick={() => handleOpenDialog(course)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(course.id)}>
                    <Delete />
                  </IconButton>
                  <Button
                    onClick={() => handleLessonOpen(course.id)}
                    size="small"
                    variant="outlined"
                    sx={{ ml: 1 }}
                  >
                    Add Lesson
                  </Button>
                </>
              }
            >
              <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
                {course.imageurl && ( 
                  <CardMedia
                    component="img"
                    image={course.imageurl} 
                    alt={course.title}
                    sx={{ width: 100, height: 60, objectFit: "cover", borderRadius: 1 }}
                  />
                )}
                <ListItemText
                  primary={<strong>{course.title}</strong>}
                  secondary={`${course.category} | ${course.instructor}`}
                />
              </Box>
            </ListItem>
            {course.lessons && course.lessons.length > 0 ? (
              <List dense sx={{ pl: 4 }}>
                {course.lessons.map((lesson) => (
                  <ListItem key={lesson.id}>
                    <ListItemText
                      primary={lesson.title}
                      secondary={
                        <>
                          <Typography variant="body2">{lesson.description}</Typography>
                          <Typography variant="body2" color="primary" sx={{ mt: 0.5 }}>
                            Video:{" "}
                            <a
                              href={lesson.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: "#90caf9" }}
                            >
                              {lesson.videoUrl}
                            </a>
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" sx={{ pl: 4, color: "gray" }}>
                No lessons yet.
              </Typography>
            )}
          </Box>
        ))}
      </List>

      <Dialog open={open} onClose={handleCloseDialog}>
        <DialogTitle>{editingCourse ? "Edit Course" : "Add Course"}</DialogTitle>
        <DialogContent>
          <TextField
            name="title"
            label="Title"
            fullWidth
            margin="dense"
            value={formData.title}
            onChange={handleInputChange}
          />
          <TextField
            name="description"
            label="Description"
            fullWidth
            margin="dense"
            value={formData.description}
            onChange={handleInputChange}
          />
          <TextField
            name="category"
            label="Category"
            fullWidth
            margin="dense"
            value={formData.category}
            onChange={handleInputChange}
          />
          <TextField
            name="instructor"
            label="Instructor"
            fullWidth
            margin="dense"
            value={formData.instructor}
            onChange={handleInputChange}
          />
          <TextField
            name="imageurl" 
            label="Image URL"
            fullWidth
            margin="dense"
            value={formData.imageurl}
            onChange={handleInputChange}
          />

          {formData.imageurl && (
            <Box mt={2}>
              <Typography variant="caption" color="text.secondary">
                Image Preview:
              </Typography>
              <Box
                component="img"
                src={formData.imageurl}
                alt="Preview"
                sx={{ width: "100%", maxHeight: 200, objectFit: "contain", mt: 1 }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingCourse ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={lessonDialogOpen} onClose={handleLessonClose}>
        <DialogTitle>Add Lesson</DialogTitle>
        <DialogContent>
          <TextField
            label="Lesson Title"
            fullWidth
            margin="dense"
            value={lessonData.title}
            onChange={(e) =>
              setLessonData({ ...lessonData, title: e.target.value })
            }
          />
          <TextField
            label="Description"
            fullWidth
            margin="dense"
            value={lessonData.description}
            onChange={(e) =>
              setLessonData({ ...lessonData, description: e.target.value })
            }
          />
          <TextField
            label="Video URL"
            fullWidth
            margin="dense"
            value={lessonData.videoUrl}
            onChange={(e) =>
              setLessonData({ ...lessonData, videoUrl: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleLessonClose}>Cancel</Button>
          <Button onClick={handleLessonSubmit} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
