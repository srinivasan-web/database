import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'

class Navbar extends Component {
  state = {search: ''}

  onChangeSearch = e => {
    this.setState({search: e.target.value})
  }

  onSearch = () => {
    const {search} = this.state
    const {history} = this.props

    if (search.trim() !== '') {
      history.push(`/search/${search}`)
    }
  }

  render() {
    return (
      <div>
        <h1>movieDB</h1>

        <Link to="/">Home</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>

        {/* IMPORTANT */}
        <input
          type="search"
          placeholder="Search"
          onChange={this.onChangeSearch}
        />

        <button type="button" onClick={this.onSearch}>
          Search
        </button>
      </div>
    )
  }
}

export default withRouter(Navbar)
