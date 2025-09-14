import React from 'react'
import { Button,Table,TableHead,TableCell,TableBody, TableRow } from '@mui/material'
import { categories } from '../../constants/data'
import { Link, useSearchParams } from 'react-router-dom'

function Categories() {


const [searchParams]=useSearchParams();
const category=searchParams.get('category');

  return (
    <div>
      <Link to={`/create?category=${category || ''}`} style={{textDecoration:'none'}}>
          <Button variant='contained' sx={{marginTop:"10px", marginBottom:"10px",width:"100%"}}>
          Create Blog
          </Button>
      </Link>
      
      <Table 
        sx={{boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)",
        width:"250px",
        borderRadius:"8px",
        fontFamily:"Arial, sans-serif",
        border:"1px solid #ccc",
        }}>
        <TableHead>
          <TableRow> 
            <TableCell>
              <Link to={"/"} style={{textDecoration:"none",color:"inherit"}}>
              All Categories
              </Link>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {
            categories.map(category=>(
              <TableRow key={category.id}>
                <TableCell>
                  <Link to={`/?category=${category.type}`} style={{textDecoration:"none",color:"inherit"}}>
                  {category.type}
                  </Link>
                </TableCell>
              </TableRow>
            ))
          }
        </TableBody>
      </Table>
    </div>

  )
}

export default Categories
