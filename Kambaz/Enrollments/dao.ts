import model from "./model";
// register the referenced models so populate() can find them
import "../Courses/model";
import "../Users/model";

export default function EnrollmentsDao() {
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  }
  function findEnrollmentsForUser(userId) {
    return model.find({ user: userId });
  }
  async function enrollUserInCourse(userId, courseId) {
    const _id = `${userId}-${courseId}`;
    const existing = await model.findById(_id);
    if (existing) return existing;
    return model.create({ _id, user: userId, course: courseId, enrollmentDate: new Date() });
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  function unenrollUserFromAllCourses(userId) {
    return model.deleteMany({ user: userId });
  }
  return {
    findCoursesForUser,
    findUsersForCourse,
    findEnrollmentsForUser,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
    unenrollUserFromAllCourses,
  };
}
