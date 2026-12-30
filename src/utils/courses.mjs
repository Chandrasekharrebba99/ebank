export function filterCourses(courses, search = '', sort = 'default') {
  const term = search.trim().toLowerCase()
  const result = courses.filter(course => typeof course.name === 'string' && course.name.toLowerCase().includes(term))
  return sort === 'name' ? result.sort((a, b) => a.name.localeCompare(b.name)) : result
}
