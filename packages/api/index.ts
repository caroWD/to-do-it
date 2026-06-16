import { api } from './src/api'
import { PORT } from './src/config'

api.listen(PORT, () =>
  console.log(`Server listening at http://localhost:${PORT}`)
)
