import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class InfoCard extends Component {
  state = {courseDetails: [], apiStatus: apiStatusConstants.initial}

  componentDidMount() {
    this.fetchData()
  }

  componentDidUpdate(previousProps) {
    if (previousProps.match.params.id !== this.props.match.params.id) {
      this.fetchData()
    }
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
      const response = await fetch(`https://apis.ccbp.in/te/courses/${encodeURIComponent(this.props.match.params.id)}`, {signal})
      if (!response.ok) throw new Error('Course request failed')
      const {course_details: details} = await response.json()
      const {id, name, image_url: imageUrl, description} = details
      if (!signal.aborted) {
        this.setState({courseDetails: {id, name, imageUrl, description}, apiStatus: apiStatusConstants.success})
      }
    } catch {
      if (!signal.aborted) this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {courseDetails} = this.state
    return (
      <div>
        <img src={courseDetails.imageUrl} alt={courseDetails.name} />
        <h1>{courseDetails.name}</h1>
        <p>{courseDetails.description}</p>
      </div>
    )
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

  render() {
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
        {this.renderProductDetails()}
      </div>
    )
  }
}

export default InfoCard
