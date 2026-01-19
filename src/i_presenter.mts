/**
 * Copyright 2026 Adligo Inc / Scott Morgan
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {I_ViewEvent} from "./i_events.mjs";
import {I_View} from "./i_view.mjs";


export interface I_Presenter {
  /**
   * This is called after the sendViewEvent method converts/adapts the data
   * to a easier to use format.  
   */
  onViewEvent<T>(event: I_ViewEvent<T>);
  
  /**
   * This is called by the view when events occur and is sent to the presenter.
   * The implementation of this is usually provided by the BasePresenter class, but may be overridden.
   */
  sendViewEvent(name: string, view: I_View, event: any);
}