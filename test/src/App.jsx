import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeEmailValue } from "./app/features/emailSlice";
import { changePassValue } from "./app/features/passSlice";

export default function App() {
  const dispatch = useDispatch();
  const email = useSelector((state) => state.email.value);
  const password = useSelector((state) => state.password.value);

  return (
    <section className="bg-black/50  w-screen h-screen overflow-x-hidden overflow-y-auto flex justify-center items-center">
      <div className="card bg-black/50 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body ">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              value={email}
              onChange={(e) => dispatch(changeEmailValue(e.target.value))}
              type="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              value={password}
              onChange={(e) => dispatch(changePassValue(e.target.value))}
              type="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4 bg-white text-black/85">
              Login
            </button>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
