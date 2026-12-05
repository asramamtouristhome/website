import { BedDouble, Check, Users } from 'lucide-react';
import { DORMITORY_CONFIG, ROOM_INVENTORY } from '../config/siteConfig';

export default function RoomInventorySection() {
  return (
    <section
      id="room-inventory"
      className="section section--white"
      aria-labelledby="inventory-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Verified Capacity</span>
          <h2 id="inventory-heading" className="section-title">
            Room Inventory &amp; Dormitory Configuration
          </h2>
          <p className="section-subtitle">
            Total overnight property capacity of {ROOM_INVENTORY.totals.totalRooms} rooms and{' '}
            {ROOM_INVENTORY.totals.guestCapacity} guests across villas, premium rooms, and group
            dormitories.
          </p>
        </div>

        <div className="inventory-layout">
          <div className="inventory-table-card">
            <div className="inventory-table-card__header">
              <Users size={19} aria-hidden="true" />
              <h3>Verified Room Inventory</h3>
            </div>
            <div className="inventory-table-wrap">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th scope="col">Room Type</th>
                    <th scope="col" className="num-col">
                      Total Rooms
                    </th>
                    <th scope="col" className="num-col">
                      Guest Capacity
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROOM_INVENTORY.rows.map((row) => (
                    <tr key={row.roomType}>
                      <td>{row.roomType}</td>
                      <td className="num-col">{row.totalRooms}</td>
                      <td className="num-col">{row.guestCapacity}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">{ROOM_INVENTORY.totals.roomType}</th>
                    <td className="num-col">{ROOM_INVENTORY.totals.totalRooms}</td>
                    <td className="num-col">{ROOM_INVENTORY.totals.guestCapacity}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="dorm-config-stack">
            {DORMITORY_CONFIG.map((dorm) => (
              <article key={dorm.id} className="dorm-config-card">
                <div className="dorm-config-card__head">
                  <div className="dorm-config-card__title-row">
                    <BedDouble size={20} color="#14532D" aria-hidden="true" />
                    <h3>{dorm.title}</h3>
                  </div>
                  <span className="dorm-config-card__rate">{dorm.tariffs}</span>
                </div>

                <ul className="dorm-config-card__list">
                  {dorm.breakdown.map((item) => (
                    <li key={item}>
                      <Check size={16} color="#65A30D" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="dorm-config-card__total">{dorm.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
