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
import {I_Presenter} from "./i_presenter.mjs";
import {I_Window} from "./i_view.mjs";

/**
 * This is the interface that represents the ClientApp's it should hide
 * the attendants from the view layer.
 */
export interface I_ClientApp {
  get name() : string;
  
  /**
   * Return the main or default presenter
   */
  get presenter(): I_Presenter;
  /**
   * get a presenter for a specific viewId
   */
  getPresenter(viewId: string): I_Presenter;
}

/**
 * Parameters for the ClientApp(s)
 */
export interface I_ClientAppParams {
  /**
   * The name of the ClientApp incase there are more than one of them
   */
  get name(): string ;
  /**
   * The window wrapper for test stubbing
   */
  get window(): I_Window;
}