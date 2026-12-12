import weekOne from './week-2026-10-12'
import weekTwo from './week-2026-10-26'
import weekThree from './week-2026-11-02'
import weekFour from './week-2026-11-09'
import weekFive from './week-2026-11-16'
import weekSix from './week-2026-11-23'
import weekSeven from './week-2026-11-30'
import weekEight from './week-2026-12-07'
import weekNine from './week-2026-12-14'

// To add a new week: create a file next to this one with the same shape,
// import it here, and add it to the array. Newest weeks are listed first.
const weeks = [weekOne, weekTwo, weekThree, weekFour, weekFive, weekSix, weekSeven, weekEight, weekNine]

export default [...weeks].sort((a, b) => (a.date < b.date ? 1 : -1))
