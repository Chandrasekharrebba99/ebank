import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {courses: [], apiStatus: apiStatusConstants.initial}

  componentDidMount() {
    this.fetchData()
  }

  componentWillUnmount() {
    this.request?.abort()
  }

  retrybtn = () => {
    this.fetchData()
  }

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.retrybtn}>
        Retry
      </button>
    </div>
  )

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
    </div>
  )

  fetchData = async () => {
    this.request?.abort()
    this.request = new AbortController()
    const {signal} = this.request
    this.setState({apiStatus: apiStatusConstants.inProgress})
    try {
      const response = await fetch('https://apis.ccbp.in/te/courses', {signal})
      if (!response.ok) throw new Error('Course request failed')
      const {courses} = await response.json()
      const result = courses.map(({id, name, logo_url: logoURL}) => ({id, name, logoURL}))
      if (!signal.aborted) this.setState({courses: result, apiStatus: apiStatusConstants.success})
    } catch {
      if (!signal.aborted) this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderProductDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }

  renderSuccessView = () => {
    const {courses} = this.state
    return (
      <div>
        <div>
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/tech-era/website-logo-img.png"
              alt="website logo"
            />
          </Link>
        </div>
        <h1>Courses</h1>
        <ul>
          {courses.map(arr => (
            <Link to={`/courses/${arr.id}`} key={arr.id}>
              <li key={arr.id}>
                <img src={arr.logoURL} alt={arr.name} />
                <p>{arr.name}</p>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <div>
        <div>{this.renderProductDetails()}</div>
      </div>
    )
  }
}

export default Home
