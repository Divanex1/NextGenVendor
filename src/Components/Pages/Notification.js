import React, { useEffect, useRef, useState } from 'react';
import notificationIcon from '../../assets/images/notifiction-icon.svg';
import { getData } from '../Services/api';
import { getSocket } from '../Services/socket';

const Notification = () => {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef(null);
  const limit = 10;


    const MarkAsAllRead = async() => {
      try {
        const data = await getData(`/admin/notification/all-read`);
      } catch (error) {
        console.error("Failed to fetch notifications", error);
      }
    };

  const fetchNotifications = async (currentPage = 1) => {
    try {
      setLoading(true);
      const data = await getData(`/admin/notification/my-notification-list?page=${currentPage}&limit=${limit}`);

      if (data.status) {
        setNotifications((prev) =>
          currentPage === 1 ? data.notifications : [...prev, ...data.notifications]
        );
        setHasMore(data.notifications.length === limit);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to fetch notifications", error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const socket = getSocket();

    const vendor = JSON.parse(localStorage.getItem("vendor"));
    const userId = vendor?._id;
    if (!userId) return;

    fetchNotifications(1);
    MarkAsAllRead()




    socket.on("notification", (newNotification) => {
      console.log("📥 New Notification:", newNotification);
      setNotifications((prev) => [newNotification, ...prev]);
    });

    return () => {
      socket.off("notification");
    };

  }, []);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchNotifications(nextPage);
        }
      },
      { threshold: 1.0 }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [hasMore, loading, page]);

  return (
    <section className="main-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6">
            <h3 className="dash-title">Notification</h3>
            <div className="custom-bredcump">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Dashboard</a></li>
                <li className="breadcrumb-item active">Notification</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <div className="cards">
              <div className="cards-body">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <ul className="notification-list">
                      {notifications.length === 0 && !loading && <p>No notifications yet</p>}
                      {notifications.map((notif) => (
                        <li key={notif._id}>
                          <div className="notification-icon">
                            <img src={notificationIcon} alt="notification" />
                          </div>
                          <div className="notification-content">
                            <h6>{notif.title}</h6>
                            <span>{notif.message}</span>
                            <p>{new Date(notif.createdAt).toLocaleString()}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {loading && <p>Loading...</p>}
                    {!hasMore && notifications.length > 0 && (
                      <p className="text-center text-muted mt-3">No more notifications</p>
                    )}

                    <div ref={observerRef} style={{ height: 1 }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Notification;
