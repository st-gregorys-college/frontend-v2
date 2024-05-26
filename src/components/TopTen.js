import React, { useEffect, useState } from 'react'
import axios from 'axios'

import Card from "./Card"
import Dropdown from "./Dropdown"
import TopTenItem from './TopTenItem'
import Modal from './Modal'

import {
  API_URL,
  PLACE_TEXT,
  TOP_TEN_MODE_OPTIONS,
  TOP_TEN_YEAR_GROUP_OPTIONS
} from '../globals'

export default function TopTen() {
  const [topTenStudents, setTopTenStudents] = useState([])

  const [showProfile, setShowProfile] = useState(false)
  const [profileData, setProfileData] = useState({})

  const [mode, setMode] = useState(TOP_TEN_MODE_OPTIONS[0].value)
  const [yearGroup, setYearGroup] = useState(TOP_TEN_YEAR_GROUP_OPTIONS[0].value)

  useEffect(async () => {
    const { data: { data } } = await axios.get(API_URL + `/data/top?year=${yearGroup}&mode=${mode}`)

    setTopTenStudents(data);
  }, [mode, yearGroup]);

  const handleShowProfile = student => {
    setShowProfile(true);
    setProfileData(student);
  }

  const handleHideProfile = () => setShowProfile(false);

  return (
    <>
      <Card
        header={
          <div className="row align-items-center" style={{height: 35}}>
            <div className="col">
              <h4 className="mb-0">Top Ten</h4>
            </div>
            <div className="col-auto" style={{padding: 0}}>
              <Dropdown
                id="top-ten-mode-dropdown"
                options={TOP_TEN_MODE_OPTIONS}
                value={mode}
                onChange={e => setMode(e.target.value)}
              />
            </div>
            <div className="col-auto">
            <Dropdown
                id="top-ten-year-dropdown"
                options={TOP_TEN_YEAR_GROUP_OPTIONS}
                value={yearGroup}
                onChange={e => setYearGroup(e.target.value)}
              />
            </div>
          </div>
        }
        body={
          <div className="list-group toptenlist" style={{padding: '1.3rem'}}>
            <div className="row">
              <div className="col-12 col-md-6">
                {
                  topTenStudents.slice(0, 5).map((student, i) => {
                    return <TopTenItem 
                      place={PLACE_TEXT[i].place}
                      sup={PLACE_TEXT[i].sup}
                      student={student}
                      click={handleShowProfile}
                      mode={mode}
                    />
                  })
                }
              </div>
              <div className="col-12 col-md-6">
                {
                  topTenStudents.slice(5, 10).map((student, i) => {
                    return <TopTenItem 
                      place={PLACE_TEXT[i + 5].place}
                      sup={PLACE_TEXT[i + 5].sup}
                      student={student}
                      click={handleShowProfile}
                      mode={mode}
                    />
                  })
                }
              </div>
            </div>
          </div>
        }
      />
      <Modal
        title={profileData.first_name + "'s profile"}
        body={
          <div></div>
        }
        onShow={showProfile}
        onClose={handleHideProfile}
      />
    </>
  );
}