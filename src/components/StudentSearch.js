import { useEffect, useState } from "react"
import axios from "axios"

import Card from "./Card";
import { Accordion } from "react-bootstrap";
import SearchItem from "./SearchItem";

import { API_URL } from "../globals";

export default function StudentSearch() {
  const [query, setQuery] = useState("")
  const [students, setStudents] = useState([])
  const [returnedStudents, setReturnedStudents] = useState([])

  useEffect(async () => {
    const { data: { data } } = await axios.get(API_URL + `/users?type=STUDENT`)

    setStudents(Object.values(data))
  }, [])

  useEffect(async () => {
    let list = []

    if (query.length === 0) {
      setReturnedStudents([])
      return
    }

    if (!isNaN(query)) {
      list = students.filter(student => {
        return student.id.startsWith(query)
      })
    } else {
      const first_half = query.substring(0, query.indexOf(" "))
      const second_half = query.substring(query.indexOf(" ") + 1)

      list = students.filter(student => {
        const first_name  = student.first_name.toLowerCase()
        const last_name  = student.last_name.toLowerCase()

        return (
          (first_name.startsWith(first_half) && last_name.startsWith(second_half)) ||
          (first_name.startsWith(second_half) && last_name.startsWith(first_half))
        )
      })
    }

    setReturnedStudents(list.slice(0, 5))
  }, [query])

  return (
    <Card
      header={
        <>
          <h4 className="mb-2">Search</h4>
          <small className="text-gray-700">Enter a student's First name, Last name or Student ID. You can also use terms such as "jo sm" or "sm jo"</small>
        </>
      }
      body={
        <>
          <div className="form-group mb-0">
            <input type="text" className="form-control" maxLength="30" value={query} onInput={e => setQuery(e.target.value.toLowerCase())} placeholder="Search" />
          </div>
          <div className="d-flex" style={{flexDirection: "column"}}>
            <Accordion>
              {
                returnedStudents.map((student, index) => {
                  return <SearchItem eventKey={index} student={student} />
                })
              }
            </Accordion>
          </div>
        </>
      }
    />
  )
}