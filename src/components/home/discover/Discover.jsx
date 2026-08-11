import React from 'react'
import "./style.css"
import Heading from '../../common/heading/Heading'
import { discover } from '../../../dummyData'

const Discover = () => {
  return (
    <>
        <section className='discover'>
            <div className="container">
                <Heading title="Discover"/>
            </div>
            <div className="content">
              {discover.map((val) => {
                return (
                  <div className="box">
                    <div className="img">
                      <img src={val.cover} alt="" />
                    </div>
                    <div className="title">
                      {val.title}
                    </div>
                  </div>
                )
              })}
            </div>
        </section>
    </>
  )
}

export default Discover