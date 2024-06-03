
import { useEffect, useState } from "react";
import axios from "axios";

import Modal from "./Modal";
import { Col, Row } from "react-bootstrap";

import { API_URL } from "../globals"

export default function ProfileModal({ user, isShowing, showModal }) {
  const [rewards, setRewards] = useState([])
  
  const handleHideModal = () => showModal(false)

  useEffect(async () => {
    if (!isShowing) return

    const path = (user.type == "STUDENT")
      ? `/rewards/student/${user.id}?limit=10`
      : `/rewards/staff/${user.id}?limit=10`

    const { data: { data } } = await axios.get(API_URL + path)

    console.log(data)

    setRewards(data)
  }, [isShowing])

  return (
    <Modal
      title={`${user.first_name}'s Profile`}
      body={
        <Row>
          <Col style={{borderRight: '1px solid #f1f4f8;'}}>

          </Col>
          <Col>
            <h4>Recent Activity</h4>
            {
              rewards.map(reward => {
                return <>
                  {reward.staff_id} - {reward.points} - {reward.type} - {reward.time}
                </>
              })
            }
          </Col>
        </Row>
      }
      onShow={isShowing}
      onClose={handleHideModal}
    />
  );
}