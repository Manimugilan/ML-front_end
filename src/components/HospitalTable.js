import {
  Table, TableBody, TableCell, TableHead,
  TableRow, Chip, Paper
} from "@mui/material";

export default function HospitalTable({ data }) {
  return (
    <Paper elevation={3} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Hospital</TableCell>
            <TableCell>Rating</TableCell>
            <TableCell>Travel Time</TableCell>
            <TableCell>Cost</TableCell>
            <TableCell>CMS</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map(h => (
            <TableRow key={h.id}>
              <TableCell>{h.name}</TableCell>
              <TableCell>{h.rating}</TableCell>
              <TableCell>{h.travel_time} min</TableCell>
              <TableCell>₹{h.cost}</TableCell>
              <TableCell>
                <Chip
                  label={h.cms ? "Compliant" : "Violation"}
                  color={h.cms ? "success" : "error"}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
