import test from 'node:test'
import assert from 'node:assert/strict'
import {filterCourses} from '../src/utils/courses.mjs'
test('filters and sorts without changing the original course order', () => {
  const courses = [{name:'Z React'}, {name:'Python'}, {name:'A React'}]
  assert.deepEqual(filterCourses(courses, ' REACT ', 'name').map(c => c.name), ['A React','Z React'])
  assert.equal(courses[0].name, 'Z React')
  assert.deepEqual(filterCourses(courses, 'missing'), [])
})
